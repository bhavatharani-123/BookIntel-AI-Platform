import requests
from bs4 import BeautifulSoup
import time
from .models import Book

def run_scraper():
    base_url = "https://books.toscrape.com/catalogue/page-{}.html"
    saved_books = []
    
    rating_map = {"One": 1.0, "Two": 2.0, "Three": 3.0, "Four": 4.0, "Five": 5.0}

    for page in range(1, 6):
        try:
            res = requests.get(base_url.format(page))
            if res.status_code != 200:
                continue
            soup = BeautifulSoup(res.text, 'html.parser')
            books = soup.find_all('article', class_='product_pod')
            
            for b in books:
                try:
                    title = b.h3.a['title']
                    book_url = b.h3.a['href']
                    if not book_url.startswith('https:'):
                        book_url = "https://books.toscrape.com/catalogue/" + book_url.replace('../', '')
                    
                    if Book.objects.filter(book_url=book_url).exists():
                        continue
                    
                    price_str = b.find('p', class_='price_color').text
                    price = float(price_str.replace('£', '').replace('Â', '').strip())
                    
                    rating_class = b.p['class'][1]
                    rating = rating_map.get(rating_class, 0.0)
                    
                    time.sleep(0.5)
                    detail_res = requests.get(book_url)
                    detail_soup = BeautifulSoup(detail_res.text, 'html.parser')
                    
                    desc_tag = detail_soup.find('div', id='product_description')
                    description = desc_tag.find_next_sibling('p').text if desc_tag else ""
                    
                    breadcrumb = detail_soup.find('ul', class_='breadcrumb')
                    genre = breadcrumb.find_all('li')[2].text.strip() if breadcrumb and len(breadcrumb.find_all('li')) > 2 else ""
                    
                    book = Book.objects.create(
                        title=title,
                        book_url=book_url,
                        price=price,
                        rating=rating,
                        description=description,
                        genre=genre,
                        author="Unknown"
                    )
                    saved_books.append(book)
                except Exception as e:
                    print(f"Error parsing a book: {e}")
                    continue
        except Exception as e:
            print(f"Error hitting page {page}: {e}")
            
    return saved_books
