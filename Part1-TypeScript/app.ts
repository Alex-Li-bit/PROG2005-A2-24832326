/*
  Author: 你的名字
  Unit: PROG2005 A2
  Part: 1
*/

// 1. 定义商品数据接口（严格类型）
interface Item {
  id: string;
  name: string;
  category: 'Electronics' | 'Furniture' | 'Clothing' | 'Tools' | 'Other';
  quantity: number;
  price: number;
  supplier: string;
  status: 'In Stock' | 'Low Stock' | 'Out of Stock';
  isHot: boolean;
  note?: string;
}

// 2. 初始化商品数组（会话级存储）
let inventory: Item[] = [];

// 3. DOM 元素获取
const addItemForm = document.getElementById('addItemForm') as HTMLFormElement;
const itemNameInput = document.getElementById('itemName') as HTMLInputElement;
const categorySelect = document.getElementById('category') as HTMLSelectElement;
const quantityInput = document.getElementById('quantity') as HTMLInputElement;
const priceInput = document.getElementById('price') as HTMLInputElement;
const supplierInput = document.getElementById('supplier') as HTMLInputElement;
const isHotCheckbox = document.getElementById('isHot') as HTMLInputElement;
const noteInput = document.getElementById('note') as HTMLTextAreaElement;
const searchInput = document.getElementById('searchInput') as HTMLInputElement;
const showAllBtn = document.getElementById('showAllBtn') as HTMLButtonElement;
const showHotBtn = document.getElementById('showHotBtn') as HTMLButtonElement;
const inventoryList = document.getElementById('inventoryList') as HTMLDivElement;

// 4. 工具函数：根据数量计算库存状态
const getStatus = (quantity: number): 'In Stock' | 'Low Stock' | 'Out of Stock' => {
  if (quantity === 0) return 'Out of Stock';
  if (quantity < 10) return 'Low Stock';
  return 'In Stock';
};

// 5. 工具函数：生成唯一ID
const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// 6. 渲染商品列表
const renderInventory = (items: Item[] = inventory) => {
  inventoryList.innerHTML = '';
  
  if (items.length === 0) {
    inventoryList.innerHTML = '<p>No items found.</p>';
    return;
  }

  items.forEach(item => {
    const itemCard = document.createElement('div');
    itemCard.className = 'item-card';
    
    itemCard.innerHTML = `
      <h3>${item.name} ${item.isHot ? '<span class="hot-badge">HOT</span>' : ''}</h3>
      <p><strong>Category:</strong> ${item.category}</p>
      <p><strong>Quantity:</strong> ${item.quantity} <span class="status-${item.status.toLowerCase().replace(' ', '-')}">(${item.status})</span></p>
      <p><strong>Price:</strong> $${item.price.toFixed(2)}</p>
      <p><strong>Supplier:</strong> ${item.supplier}</p>
      ${item.note ? `<p><strong>Note:</strong> ${item.note}</p>` : ''}
      <div class="item-actions">
        <button class="edit-btn" data-id="${item.id}">Edit</button>
        <button class="delete-btn" data-id="${item.id}">Delete</button>
      </div>
    `;

    // 绑定编辑/删除事件
    const editBtn = itemCard.querySelector('.edit-btn') as HTMLButtonElement;
    const deleteBtn = itemCard.querySelector('.delete-btn') as HTMLButtonElement;

    editBtn.addEventListener('click', () => editItem(item.id));
    deleteBtn.addEventListener('click', () => deleteItem(item.id));

    inventoryList.appendChild(itemCard);
  });
};

// 7. 添加商品
const addItem = (e: Event) => {
  e.preventDefault();

  // 数据验证
  const name = itemNameInput.value.trim();
  const category = categorySelect.value as Item['category'];
  const quantity = parseInt(quantityInput.value);
  const price = parseFloat(priceInput.value);
  const supplier = supplierInput.value.trim();
  const isHot = isHotCheckbox.checked;
  const note = noteInput.value.trim();

  if (!name || !supplier) {
    alert('Name and Supplier are required!');
    return;
  }

  if (isNaN(quantity) || quantity < 0) {
    alert('Quantity must be a non-negative number!');
    return;
  }

  if (isNaN(price) || price < 0) {
    alert('Price must be a non-negative number!');
    return;
  }

  // 创建新商品
  const newItem: Item = {
    id: generateId(),
    name,
    category,
    quantity,
    price,
    supplier,
    status: getStatus(quantity),
    isHot,
    note: note || undefined
  };

  inventory.push(newItem);
  renderInventory();
  addItemForm.reset();
};

// 8. 编辑商品
const editItem = (id: string) => {
  const item = inventory.find(i => i.id === id);
  if (!item) return;

  // 填充表单
  itemNameInput.value = item.name;
  categorySelect.value = item.category;
  quantityInput.value = item.quantity.toString();
  priceInput.value = item.price.toString();
  supplierInput.value = item.supplier;
  isHotCheckbox.checked = item.isHot;
  noteInput.value = item.note || '';

  // 改为更新模式
  addItemForm.onsubmit = (e) => {
    e.preventDefault();

    // 验证并更新
    const name = itemNameInput.value.trim();
    const category = categorySelect.value as Item['category'];
    const quantity = parseInt(quantityInput.value);
    const price = parseFloat(priceInput.value);
    const supplier = supplierInput.value.trim();
    const isHot = isHotCheckbox.checked;
    const note = noteInput.value.trim();

    if (!name || !supplier) {
      alert('Name and Supplier are required!');
      return;
    }

    if (isNaN(quantity) || quantity < 0) {
      alert('Quantity must be a non-negative number!');
      return;
    }

    if (isNaN(price) || price < 0) {
      alert('Price must be a non-negative number!');
      return;
    }

    // 更新商品
    item.name = name;
    item.category = category;
    item.quantity = quantity;
    item.price = price;
    item.supplier = supplier;
    item.status = getStatus(quantity);
    item.isHot = isHot;
    item.note = note || undefined;

    renderInventory();
    addItemForm.reset();
    // 恢复添加模式
    addItemForm.onsubmit = addItem;
  };
};

// 9. 删除商品（带确认）
const deleteItem = (id: string) => {
  const item = inventory.find(i => i.id === id);
  if (!item) return;

  if (confirm(`Are you sure you want to delete "${item.name}"?`)) {
    inventory = inventory.filter(i => i.id !== id);
    renderInventory();
  }
};

// 10. 搜索商品
const searchItems = () => {
  const searchTerm = searchInput.value.trim().toLowerCase();
  if (!searchTerm) {
    renderInventory();
    return;
  }

  const filteredItems = inventory.filter(item => 
    item.name.toLowerCase().includes(searchTerm)
  );
  renderInventory(filteredItems);
};

// 11. 显示热销商品
const showHotItems = () => {
  const hotItems = inventory.filter(item => item.isHot);
  renderInventory(hotItems);
};

// 12. 绑定事件
addItemForm.addEventListener('submit', addItem);
searchInput.addEventListener('input', searchItems);
showAllBtn.addEventListener('click', () => renderInventory());
showHotBtn.addEventListener('click', showHotItems);

// 13. 初始渲染
renderInventory();