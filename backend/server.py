from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
from typing import Optional
import os
from dotenv import load_dotenv
from motor.motor_asyncio import AsyncIOMotorClient
import uuid
from datetime import datetime
import logging

# Load environment variables
load_dotenv()

# Set up logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(title="Sthavia API", description="Construction & Interior Design Company API")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with specific origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# MongoDB connection
MONGO_URL = os.getenv("MONGO_URL", "mongodb://localhost:27017")
client = AsyncIOMotorClient(MONGO_URL)
db = client.sthavia_db

# Pydantic models
class ContactRequest(BaseModel):
    name: str
    email: EmailStr
    phone: str
    projectType: Optional[str] = None
    message: Optional[str] = None

class ContactResponse(BaseModel):
    id: str
    name: str
    email: str
    phone: str
    projectType: Optional[str] = None
    message: Optional[str] = None
    created_at: datetime
    status: str = "pending"

@app.on_event("startup")
async def startup_event():
    """Initialize database connection and create indexes"""
    try:
        # Test database connection
        await client.admin.command('ping')
        logger.info("Successfully connected to MongoDB")
        
        # Create indexes for better performance
        await db.contacts.create_index("email")
        await db.contacts.create_index("created_at")
        logger.info("Database indexes created successfully")
    except Exception as e:
        logger.error(f"Failed to connect to database: {e}")
        raise

@app.on_event("shutdown")
async def shutdown_event():
    """Close database connection"""
    client.close()
    logger.info("Database connection closed")

@app.get("/")
async def root():
    """Health check endpoint"""
    return {"message": "Sthavia API is running", "status": "healthy"}

@app.get("/api/health")
async def health_check():
    """Detailed health check"""
    try:
        # Test database connection
        await client.admin.command('ping')
        return {
            "status": "healthy",
            "database": "connected",
            "timestamp": datetime.utcnow()
        }
    except Exception as e:
        return {
            "status": "unhealthy",
            "database": "disconnected",
            "error": str(e),
            "timestamp": datetime.utcnow()
        }

@app.post("/api/contact", response_model=ContactResponse)
async def submit_contact_request(contact: ContactRequest):
    """Submit a new contact request for quotation"""
    try:
        # Create contact document
        contact_doc = {
            "id": str(uuid.uuid4()),
            "name": contact.name,
            "email": contact.email,
            "phone": contact.phone,
            "projectType": contact.projectType,
            "message": contact.message,
            "created_at": datetime.utcnow(),
            "status": "pending"
        }
        
        # Insert into database
        result = await db.contacts.insert_one(contact_doc)
        
        if result.inserted_id:
            logger.info(f"New contact request submitted: {contact.email}")
            return ContactResponse(**contact_doc)
        else:
            raise HTTPException(status_code=500, detail="Failed to save contact request")
            
    except Exception as e:
        logger.error(f"Error submitting contact request: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

@app.get("/api/contacts")
async def get_all_contacts(skip: int = 0, limit: int = 100):
    """Get all contact requests (for admin use)"""
    try:
        cursor = db.contacts.find().sort("created_at", -1).skip(skip).limit(limit)
        contacts = []
        
        async for contact in cursor:
            contact["_id"] = str(contact["_id"])  # Convert ObjectId to string
            contacts.append(contact)
        
        total_count = await db.contacts.count_documents({})
        
        return {
            "contacts": contacts,
            "total": total_count,
            "skip": skip,
            "limit": limit
        }
    except Exception as e:
        logger.error(f"Error fetching contacts: {e}")
        raise HTTPException(status_code=500, detail="Failed to fetch contacts")

@app.get("/api/contact/{contact_id}")
async def get_contact_by_id(contact_id: str):
    """Get a specific contact request by ID"""
    try:
        contact = await db.contacts.find_one({"id": contact_id})
        
        if not contact:
            raise HTTPException(status_code=404, detail="Contact request not found")
        
        contact["_id"] = str(contact["_id"])  # Convert ObjectId to string
        return contact
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error fetching contact {contact_id}: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

@app.put("/api/contact/{contact_id}/status")
async def update_contact_status(contact_id: str, status: str):
    """Update the status of a contact request"""
    try:
        valid_statuses = ["pending", "contacted", "quoted", "completed", "cancelled"]
        
        if status not in valid_statuses:
            raise HTTPException(
                status_code=400, 
                detail=f"Invalid status. Must be one of: {', '.join(valid_statuses)}"
            )
        
        result = await db.contacts.update_one(
            {"id": contact_id},
            {"$set": {"status": status, "updated_at": datetime.utcnow()}}
        )
        
        if result.matched_count == 0:
            raise HTTPException(status_code=404, detail="Contact request not found")
        
        return {"message": "Status updated successfully", "contact_id": contact_id, "new_status": status}
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error updating contact status: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

@app.delete("/api/contact/{contact_id}")
async def delete_contact(contact_id: str):
    """Delete a contact request"""
    try:
        result = await db.contacts.delete_one({"id": contact_id})
        
        if result.deleted_count == 0:
            raise HTTPException(status_code=404, detail="Contact request not found")
        
        logger.info(f"Contact request deleted: {contact_id}")
        return {"message": "Contact request deleted successfully", "contact_id": contact_id}
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error deleting contact: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

# Analytics endpoint
@app.get("/api/analytics/contacts")
async def get_contact_analytics():
    """Get analytics data for contact requests"""
    try:
        # Count by status
        pipeline = [
            {"$group": {"_id": "$status", "count": {"$sum": 1}}},
            {"$sort": {"count": -1}}
        ]
        
        status_counts = []
        async for result in db.contacts.aggregate(pipeline):
            status_counts.append({"status": result["_id"], "count": result["count"]})
        
        # Count by month (last 12 months)
        monthly_pipeline = [
            {
                "$group": {
                    "_id": {
                        "year": {"$year": "$created_at"},
                        "month": {"$month": "$created_at"}
                    },
                    "count": {"$sum": 1}
                }
            },
            {"$sort": {"_id.year": -1, "_id.month": -1}},
            {"$limit": 12}
        ]
        
        monthly_counts = []
        async for result in db.contacts.aggregate(monthly_pipeline):
            monthly_counts.append({
                "year": result["_id"]["year"],
                "month": result["_id"]["month"],
                "count": result["count"]
            })
        
        total_contacts = await db.contacts.count_documents({})
        
        return {
            "total_contacts": total_contacts,
            "status_breakdown": status_counts,
            "monthly_breakdown": monthly_counts
        }
        
    except Exception as e:
        logger.error(f"Error fetching analytics: {e}")
        raise HTTPException(status_code=500, detail="Failed to fetch analytics")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)