from playwright.sync_api import sync_playwright
import os

def verify_homepage():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        # Construct the file URL
        file_path = os.path.abspath("akash_jewellers_platform/index.html")
        url = f"file://{file_path}"

        print(f"Navigating to {url}")
        page.goto(url)

        # Wait for the product grid to have content
        page.wait_for_selector("#product-grid > div")

        # Take a screenshot of the full page
        screenshot_path = "verification/homepage.png"
        page.screenshot(path=screenshot_path, full_page=True)
        print(f"Screenshot saved to {screenshot_path}")

        browser.close()

if __name__ == "__main__":
    verify_homepage()
