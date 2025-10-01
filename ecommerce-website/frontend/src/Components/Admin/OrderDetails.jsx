import React from 'react';
import './OrderDetails.css';

const OrderDetails = ({ order, onClose }) => {
  if (!order) return null;

  return (
    <div className="order-details-overlay">
      <div className="order-details-modal">
        <div className="modal-header">
          <h3>Order Details</h3>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        
        <div className="modal-content">
          <div className="order-info">
            <p><strong>Order ID:</strong> {order._id}</p>
            <p><strong>User ID:</strong> {order.userId}</p>
            <p><strong>Date:</strong> {new Date(order.date).toLocaleString()}</p>
            <p><strong>Status:</strong> <span className={`status ${order.status.toLowerCase().replace(' ', '-')}`}>{order.status}</span></p>
            <p><strong>Total Amount:</strong> ₹{order.amount}</p>
            <p><strong>Payment Status:</strong> {order.payment ? 'Paid' : 'Pending'}</p>
          </div>

          <div className="address-info">
            <h4>Delivery Address</h4>
            <p>{order.address?.firstName} {order.address?.lastName}</p>
            <p>{order.address?.street}</p>
            <p>{order.address?.city}, {order.address?.state} - {order.address?.zipcode}</p>
            <p>Phone: {order.address?.phone}</p>
          </div>

          <div className="items-info">
            <h4>Order Items</h4>
            <div className="items-list">
              {order.items?.map((item, index) => (
                <div key={index} className="item-row">
                  <span>{item.name}</span>
                  <span>Qty: {item.quantity}</span>
                  <span>₹{item.price}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;