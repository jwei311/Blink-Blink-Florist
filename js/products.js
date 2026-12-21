
const filters = [...document.querySelectorAll('.filter')];
const productGrid = document.getElementById('productGrid');
const search = document.getElementById('search');
const empty = document.getElementById('empty');
const productStatus = document.getElementById('productStatus');

let products = [];

// Read category from URL
// Example: products.html?category=bouquets
const params = new URLSearchParams(window.location.search);
const requestedCategory = params.get('category');

let active = ['wedding-car', 'soap-flower', 'grand-opening'].includes(requestedCategory)
  ? requestedCategory
  : 'all';


function categoryToFilter(category) {
  const value = (category || '').trim().toLowerCase();

  const aliases = {
    'wedding car': 'wedding-car',
    'wedding-car': 'wedding-car',

    'soap flower': 'soap-flower',
    'soap flowers': 'soap-flower',
    'soap-flower': 'soap-flower',

    'grand opening': 'grand-opening',
    'grand-opening': 'grand-opening'
  };

  return aliases[value] || value.replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}


// Create product card
function makeProductCard(product) {
  const card = document.createElement('article');
  card.className = 'product-card';
  card.dataset.category = categoryToFilter(product.category);
  card.dataset.name = `${product.name || ''} ${product.description || ''}`.toLowerCase();

  const photo = document.createElement('div');
  photo.className = 'product-photo';

  if (product.image_url) {
    const image = document.createElement('img');
    image.src = product.image_url;
    image.alt = product.name || 'Flower arrangement';
    image.loading = 'lazy';
    photo.appendChild(image);
  } else {
    const placeholder = document.createElement('div');
    placeholder.style.cssText = 'height:330px;display:grid;place-items:center;color:var(--muted);';
    placeholder.textContent = 'Image coming soon';
    photo.appendChild(placeholder);
  }

  const info = document.createElement('div');
  info.className = 'product-info';

  const details = document.createElement('div');

  const title = document.createElement('h3');
  title.textContent = product.name || 'Untitled product';

  const description = document.createElement('p');
  description.textContent = product.description || '';

  const price = document.createElement('p');
  price.className = 'product-price';
  price.textContent = `RM ${Number(product.price || 0).toFixed(2)}`;

  details.append(title, description, price);

  const enquire = document.createElement('a');
  enquire.className = 'enquire';

  enquire.href = `https://wa.me/60127217991?text=${encodeURIComponent(
    `Hi Blink Blink, I'm interested in ${product.name || 'this arrangement'}.`
  )}`;

  enquire.target = '_blank';
  enquire.rel = 'noopener';
  enquire.textContent = 'Enquire ↗';

  info.append(details, enquire);
  card.append(photo, info);

  return card;
}


// Display filtered products
function updateProducts() {
  if (!productGrid || !search || !empty) return;

  const query = search.value.trim().toLowerCase();

  const visibleProducts = products.filter(product => {
    const category = categoryToFilter(product.category);

    const searchableText = `
      ${product.name || ''}
      ${product.description || ''}
      ${product.category || ''}
    `.toLowerCase();

    const matchesCategory = active === 'all' || category === active;
    const matchesSearch = searchableText.includes(query);

    return matchesCategory && matchesSearch;
  });

  productGrid.replaceChildren();

  visibleProducts.forEach(product => {
    productGrid.appendChild(makeProductCard(product));
  });

  empty.style.display = visibleProducts.length ? 'none' : 'block';
}


// Load products from Supabase
async function loadProducts() {
  if (!productStatus || !productGrid || !empty) return;

  productStatus.textContent = 'Loading flowers...';

  const { data, error } = await supabaseClient
    .from('products')
    .select('id, name, description, price, category, image_url, is_active, sort_order')
    .eq('is_active', true)
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Supabase product loading error:', error);
    productStatus.textContent = 'Unable to load products right now. Please try again later.';
    empty.style.display = 'none';
    return;
  }

  products = data || [];
  productStatus.remove();

  if (!products.length) {
    empty.style.display = 'block';
    return;
  }

  updateProducts();
}


// Category filter buttons
filters.forEach(button => {

  // Set initial active category from URL
  button.classList.toggle('active', button.dataset.filter === active);

  button.addEventListener('click', () => {

    filters.forEach(item => item.classList.remove('active'));

    button.classList.add('active');

    active = button.dataset.filter;

    updateProducts();
  });

});


// Search
if (search) {
  search.addEventListener('input', updateProducts);
}


// Expose function for main.js to call
window.loadProducts = loadProducts;
