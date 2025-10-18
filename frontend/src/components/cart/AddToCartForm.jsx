import React, { useState } from 'react';
import { FaPlus, FaTshirt, FaPalette, FaRuler, FaImage, FaTimes } from 'react-icons/fa';
// CHANGED: Import the new 'addToCart' function from our API service
import { addToCart } from '../../services/api'; // Make sure this path is correct for your project structure

function AddToCartForm({ onItemAdded, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    size: '',
    color: '',
    quantity: 1,
    price: '',
    customization: '',
    image: ''
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  // --- No changes needed for data arrays ---
  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  const colors = [
    { name: 'White', value: 'White', hex: '#FFFFFF' },
    { name: 'Black', value: 'Black', hex: '#000000' },
    { name: 'Navy Blue', value: 'Navy Blue', hex: '#1e3a8a' },
    { name: 'Red', value: 'Red', hex: '#dc2626' },
    { name: 'Green', value: 'Green', hex: '#16a34a' },
    { name: 'Yellow', value: 'Yellow', hex: '#eab308' },
    { name: 'Pink', value: 'Pink', hex: '#ec4899' },
    { name: 'Gray', value: 'Gray', hex: '#6b7280' }
  ];
  const tshirtTypes = [
    'Custom Polo Shirt',
    'Round Neck T-Shirt',
    'V-Neck T-Shirt',
    'Hoodie',
    'Tank Top',
    'Long Sleeve T-Shirt'
  ];
  const sampleImages = [
    'https://images.pexels.com/photos/769733/pexels-photo-769733.jpeg',
    'https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg',
    'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg',
    'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg'
  ];

  // --- No changes needed for validation or input handling logic ---
  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Product name is required';
    if (!formData.size) newErrors.size = 'Size is required';
    if (!formData.color) newErrors.color = 'Color is required';
    if (!formData.price || formData.price <= 0) newErrors.price = 'Valid price is required';
    if (formData.quantity < 1) newErrors.quantity = 'Quantity must be at least 1';
    if (!formData.image) newErrors.image = 'Product image is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };


  // --- UPDATED: This function now calls the backend API ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setLoading(true);
    try {
      // Create the data object that matches our backend schema
      const cartItemData = {
        name: formData.name,
        image: formData.image,
        size: formData.size,
        color: formData.color,
        customization: formData.customization || 'No customization',
        quantity: parseInt(formData.quantity),
        price: parseFloat(formData.price)
      };

      // Call the API function to send the data to the backend
      await addToCart(cartItemData);
      
      // Call the parent component's function to signal that an item was added
      onItemAdded();
      
      // Reset the form on success
      setFormData({
        name: '',
        size: '',
        color: '',
        quantity: 1,
        price: '',
        customization: '',
        image: ''
      });
      
      alert('Item added to cart successfully!');
    } catch (error) {
      console.error('Failed to add item to cart:', error);
      // Display a more specific error if the server sends one back
      const errorMessage = error.response?.data?.message || 'Error adding item to cart. Please try again.';
      alert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // --- No changes needed for styles or JSX rendering ---
  const cardStyle = {
    background: 'linear-gradient(180deg, rgba(11,18,32,0.8) 0%, rgba(17,24,39,0.92) 100%)',
    border: '1px solid var(--card-border)',
    borderRadius: 18,
    padding: 24,
    backdropFilter: 'blur(6px)',
    boxShadow: '0 4px 22px var(--card-glow)'
  };

  const inputStyle = {
    width: '100%',
    padding: '12px 16px',
    background: 'rgba(17,24,39,0.6)',
    border: '1px solid var(--card-border)',
    borderRadius: 12,
    color: 'var(--text)',
    fontSize: 14,
    outline: 'none',
    transition: 'border-color 0.2s ease'
  };

  const errorStyle = {
    color: '#ef4444',
    fontSize: 12,
    marginTop: 4
  };

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(0,0,0,0.8)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 1000, padding: 20
    }}>
      <div style={{ ...cardStyle, maxWidth: 600, width: '100%', maxHeight: '90vh', overflowY: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <h2 style={{ margin: 0, fontSize: 24, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 12 }}>
            <FaPlus />
            Add Item to Cart
          </h2>
          <button onClick={onClose} style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              width: 32, height: 32, background: 'rgba(239,68,68,0.2)',
              border: '1px solid rgba(239,68,68,0.3)', borderRadius: 8,
              color: '#ef4444', cursor: 'pointer'
          }}>
            <FaTimes />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gap: 20 }}>
            {/* Product Name */}
            <div>
              <label style={{ display: 'block', marginBottom: 8, fontSize: 14, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
                <FaTshirt /> Product Name *
              </label>
              <select value={formData.name} onChange={(e) => handleInputChange('name', e.target.value)}
                style={{ ...inputStyle, borderColor: errors.name ? '#ef4444' : 'var(--card-border)' }}>
                <option value="">Select a T-shirt type</option>
                {tshirtTypes.map(type => ( <option key={type} value={type}>{type}</option> ))}
              </select>
              {errors.name && <div style={errorStyle}>{errors.name}</div>}
            </div>

            {/* Size and Color Row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div>
                <label style={{ display: 'block', marginBottom: 8, fontSize: 14, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <FaRuler /> Size *
                </label>
                <select value={formData.size} onChange={(e) => handleInputChange('size', e.target.value)}
                  style={{ ...inputStyle, borderColor: errors.size ? '#ef4444' : 'var(--card-border)' }}>
                  <option value="">Select size</option>
                  {sizes.map(size => ( <option key={size} value={size}>{size}</option> ))}
                </select>
                {errors.size && <div style={errorStyle}>{errors.size}</div>}
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: 8, fontSize: 14, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <FaPalette /> Color *
                </label>
                <select value={formData.color} onChange={(e) => handleInputChange('color', e.target.value)}
                  style={{ ...inputStyle, borderColor: errors.color ? '#ef4444' : 'var(--card-border)' }}>
                  <option value="">Select color</option>
                  {colors.map(color => ( <option key={color.value} value={color.value}>{color.name}</option> ))}
                </select>
                {errors.color && <div style={errorStyle}>{errors.color}</div>}
              </div>
            </div>

            {/* Quantity and Price Row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div>
                <label style={{ display: 'block', marginBottom: 8, fontSize: 14, fontWeight: 600 }}>Quantity *</label>
                <input type="number" min="1" value={formData.quantity} onChange={(e) => handleInputChange('quantity', e.target.value)}
                  style={{ ...inputStyle, borderColor: errors.quantity ? '#ef4444' : 'var(--card-border)' }} />
                {errors.quantity && <div style={errorStyle}>{errors.quantity}</div>}
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: 8, fontSize: 14, fontWeight: 600 }}>Price (LKR) *</label>
                <input type="number" min="0" step="0.01" value={formData.price} onChange={(e) => handleInputChange('price', e.target.value)}
                  style={{ ...inputStyle, borderColor: errors.price ? '#ef4444' : 'var(--card-border)' }} />
                {errors.price && <div style={errorStyle}>{errors.price}</div>}
              </div>
            </div>

            {/* Product Image */}
            <div>
              <label style={{ display: 'block', marginBottom: 8, fontSize: 14, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
                <FaImage /> Product Image *
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 12, marginBottom: 12 }}>
                {sampleImages.map((imageUrl, index) => (
                  <div key={index} onClick={() => handleInputChange('image', imageUrl)} style={{
                      width: '100%', height: 80, background: `url(${imageUrl}) center/cover`,
                      borderRadius: 8, border: formData.image === imageUrl ? '2px solid var(--accent-1)' : '1px solid rgba(55,65,81,0.3)',
                      cursor: 'pointer', transition: 'border-color 0.2s ease'
                  }} />
                ))}
              </div>
              <input type="url" placeholder="Or enter custom image URL" value={formData.image} onChange={(e) => handleInputChange('image', e.target.value)}
                style={{ ...inputStyle, borderColor: errors.image ? '#ef4444' : 'var(--card-border)' }} />
              {errors.image && <div style={errorStyle}>{errors.image}</div>}
            </div>

            {/* Customization */}
            <div>
              <label style={{ display: 'block', marginBottom: 8, fontSize: 14, fontWeight: 600 }}>Customization Details</label>
              <textarea value={formData.customization} onChange={(e) => handleInputChange('customization', e.target.value)}
                placeholder="Describe any custom printing, embroidery, or design requirements..." rows={3}
                style={{ ...inputStyle, resize: 'vertical', fontFamily: 'inherit' }} />
            </div>

            {/* Submit Button */}
            <button type="submit" disabled={loading} style={{
                width: '100%', padding: '16px 24px',
                background: loading ? 'rgba(156,163,175,0.2)' : 'linear-gradient(135deg, rgba(16,185,129,0.3), rgba(16,185,129,0.4))',
                border: `1px solid ${loading ? 'rgba(156,163,175,0.3)' : 'rgba(16,185,129,0.5)'}`,
                borderRadius: 12, color: loading ? 'var(--muted)' : 'var(--accent-3)',
                cursor: loading ? 'not-allowed' : 'pointer', fontSize: 16, fontWeight: 700,
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, transition: 'all 0.2s ease'
              }}>
              {loading ? (
                <>
                  <div style={{
                      width: 16, height: 16, border: '2px solid var(--muted)',
                      borderTop: '2px solid var(--accent-3)', borderRadius: '50%',
                      animation: 'spin 1s linear infinite'
                  }} />
                  Adding to Cart...
                </>
              ) : (
                <>
                  <FaPlus />
                  Add to Cart
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddToCartForm;