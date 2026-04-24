import React from 'react';

const Page2 = () => {
  return (
    <div style={{ padding: '20px', minHeight: '80vh', backgroundColor: '#fdfbfb' }}>
      <h1 style={{ color: '#e74c3c' }}>Micro-Frontend: Page 2</h1>
      <p style={{ color: '#333', fontSize: '18px' }}>
        Đây là nội dung của một trang hoàn chỉnh khác được load từ <b>remote2</b>.
      </p>
      
      <div style={{ marginTop: '30px', display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: '250px', padding: '20px', backgroundColor: '#ffeaa7', borderRadius: '8px' }}>
          <h4>Thống kê bán hàng</h4>
          <p>Nội dung module Dashboard...</p>
        </div>
        <div style={{ flex: 1, minWidth: '250px', padding: '20px', backgroundColor: '#a29bfe', borderRadius: '8px', color: 'white' }}>
          <h4>Thông báo mới</h4>
          <p>Không có tin nhắn mới nào.</p>
        </div>
      </div>
    </div>
  );
};

export default Page2;
