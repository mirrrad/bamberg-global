# Product feeds

`meta-catalog.csv` is fetched daily by the Meta catalogue "Kavaru Products"
(Commerce Manager, business portfolio "Kavaru Coffee"). It is served at
https://kavaru.co/src/feeds/meta-catalog.csv.

Google Merchant Center uses a Google Sheet in Drive instead
("Kavaru Google Merchant Center product feed").

When a product, price or photo changes in Zoho, update both.

Product photos for both feeds are served from kavaru.co
(`assets/images/products/<product>/`), not from Zoho's image host.
Google Merchant Center could not fetch the Zoho image links and marked the
products "broken image link". Use lowercase file names with hyphens and no
spaces.
