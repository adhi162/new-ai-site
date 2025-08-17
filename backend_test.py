import requests
import sys
import json
from datetime import datetime
import uuid

class SthaviaAPITester:
    def __init__(self, base_url="https://design-consult.preview.emergentagent.com"):
        self.base_url = base_url
        self.tests_run = 0
        self.tests_passed = 0
        self.contact_id = None

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.base_url}/{endpoint}" if not endpoint.startswith('http') else endpoint
        if headers is None:
            headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=headers, timeout=10)
            elif method == 'DELETE':
                response = requests.delete(url, headers=headers, timeout=10)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    response_data = response.json()
                    print(f"   Response: {json.dumps(response_data, indent=2)[:200]}...")
                    return True, response_data
                except:
                    return True, {}
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                try:
                    error_data = response.json()
                    print(f"   Error: {error_data}")
                except:
                    print(f"   Error: {response.text}")
                return False, {}

        except requests.exceptions.Timeout:
            print(f"❌ Failed - Request timeout")
            return False, {}
        except requests.exceptions.ConnectionError:
            print(f"❌ Failed - Connection error")
            return False, {}
        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            return False, {}

    def test_root_endpoint(self):
        """Test root health check"""
        return self.run_test("Root Health Check", "GET", "", 200)

    def test_api_health(self):
        """Test API health endpoint"""
        return self.run_test("API Health Check", "GET", "api/health", 200)

    def test_create_contact(self):
        """Test creating a new contact request"""
        contact_data = {
            "name": "John Doe",
            "email": "john.doe@example.com",
            "phone": "+1-555-123-4567",
            "projectType": "Interior Design",
            "message": "I need help with my living room design"
        }
        
        success, response = self.run_test(
            "Create Contact Request",
            "POST",
            "api/contact",
            200,
            data=contact_data
        )
        
        if success and 'id' in response:
            self.contact_id = response['id']
            print(f"   Created contact with ID: {self.contact_id}")
        
        return success, response

    def test_get_all_contacts(self):
        """Test getting all contacts"""
        return self.run_test("Get All Contacts", "GET", "api/contacts", 200)

    def test_get_contact_by_id(self):
        """Test getting a specific contact by ID"""
        if not self.contact_id:
            print("❌ Skipped - No contact ID available")
            return False, {}
        
        return self.run_test(
            "Get Contact by ID",
            "GET",
            f"api/contact/{self.contact_id}",
            200
        )

    def test_update_contact_status(self):
        """Test updating contact status"""
        if not self.contact_id:
            print("❌ Skipped - No contact ID available")
            return False, {}
        
        return self.run_test(
            "Update Contact Status",
            "PUT",
            f"api/contact/{self.contact_id}/status?status=contacted",
            200
        )

    def test_get_analytics(self):
        """Test analytics endpoint"""
        return self.run_test("Get Contact Analytics", "GET", "api/analytics/contacts", 200)

    def test_invalid_contact_creation(self):
        """Test creating contact with invalid data"""
        invalid_data = {
            "name": "Test User",
            "email": "invalid-email",  # Invalid email format
            "phone": "+1-555-123-4567"
        }
        
        return self.run_test(
            "Create Contact with Invalid Email",
            "POST",
            "api/contact",
            422,  # Validation error
            data=invalid_data
        )

    def test_get_nonexistent_contact(self):
        """Test getting a contact that doesn't exist"""
        fake_id = str(uuid.uuid4())
        return self.run_test(
            "Get Non-existent Contact",
            "GET",
            f"api/contact/{fake_id}",
            404
        )

    def test_delete_contact(self):
        """Test deleting a contact (cleanup)"""
        if not self.contact_id:
            print("❌ Skipped - No contact ID available")
            return False, {}
        
        return self.run_test(
            "Delete Contact",
            "DELETE",
            f"api/contact/{self.contact_id}",
            200
        )

def main():
    print("🚀 Starting Sthavia API Testing...")
    print("=" * 50)
    
    tester = SthaviaAPITester()
    
    # Run all tests
    test_methods = [
        tester.test_root_endpoint,
        tester.test_api_health,
        tester.test_create_contact,
        tester.test_get_all_contacts,
        tester.test_get_contact_by_id,
        tester.test_update_contact_status,
        tester.test_get_analytics,
        tester.test_invalid_contact_creation,
        tester.test_get_nonexistent_contact,
        tester.test_delete_contact
    ]
    
    for test_method in test_methods:
        try:
            test_method()
        except Exception as e:
            print(f"❌ Test failed with exception: {str(e)}")
    
    # Print final results
    print("\n" + "=" * 50)
    print(f"📊 Test Results: {tester.tests_passed}/{tester.tests_run} tests passed")
    
    if tester.tests_passed == tester.tests_run:
        print("🎉 All tests passed! Backend API is working correctly.")
        return 0
    else:
        print(f"⚠️  {tester.tests_run - tester.tests_passed} tests failed. Please check the issues above.")
        return 1

if __name__ == "__main__":
    sys.exit(main())