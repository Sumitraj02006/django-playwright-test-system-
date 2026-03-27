import pytest
from playwright.sync_api import Page, expect

# Reusable utility for login
def login_user(page: Page, base_url: str):
    page.goto(f"{base_url}/login/")
    page.fill('input[name="username"]', "testuser")
    page.fill('input[name="password"]', "password123")
    page.click('button[type="submit"]')
    expect(page).to_have_url(f"{base_url}/dashboard/")

def test_login_and_create_task(page: Page, live_server):
    base_url = live_server.url
    
    # 1. Test Login
    login_user(page, base_url)
    
    # 2. Test CRUD: Create Task
    page.click('text=Add New Task')
    page.fill('input[name="title"]', "Finish GSoC Proposal")
    page.click('button:has-text("Save")')
    
    # 3. Verify Task in List
    expect(page.locator('text=Finish GSoC Proposal')).to_be_visible()

def test_form_validation(page: Page, live_server):
    page.goto(f"{live_server.url}/register/")
    page.click('button[type="submit"]')
    # Check for Django's default error messages
    expect(page.locator('.errorlist')).to_be_visible()
