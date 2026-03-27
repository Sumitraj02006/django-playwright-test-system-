from selenium import webdriver
from selenium.webdriver.common.by import By
import unittest

class DjangoSeleniumTest(unittest.TestCase):
    def setUp(self):
        self.driver = webdriver.Chrome()
        self.base_url = "http://localhost:8000"

    def test_login(self):
        driver = self.driver
        driver.get(f"{self.base_url}/login/")
        
        # Selenium is verbose and requires explicit waits often
        username_input = driver.find_element(By.NAME, "username")
        username_input.send_keys("testuser")
        
        password_input = driver.find_element(By.NAME, "password")
        password_input.send_keys("password123")
        
        submit_button = driver.find_element(By.CSS_SELECTOR, "button[type='submit']")
        submit_button.click()
        
        # Manual assertion of URL
        self.assertIn("/dashboard/", driver.current_url)

    def tearDown(self):
        self.driver.quit()
