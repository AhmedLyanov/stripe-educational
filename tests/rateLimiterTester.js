const axios = require('axios');

const BASE_URL = 'http://localhost:5000/auth';
const AUTH_TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2OGUyZDM1ZmUyMmJlYjE5MjU1YjRmMTgiLCJlbWFpbCI6Ikx5YW5vdkFCMjRAbWFnYXMuaXRodWIucnUiLCJpYXQiOjE3NTk2OTU3MTEsImV4cCI6MTc2MDMwMDUxMX0.A8ZZgaV9HlBBHmSD9YN7UILWc4OlD4oDjWzIaflC72k'; // Получите токен после логина

async function testRateLimit() {
  const config = {
    headers: {
      'Authorization': `Bearer ${AUTH_TOKEN}`,
      'Content-Type': 'application/json'
    }
  };

  const productData = {
    productId: '68e2d71efc85392079d4d590' 
  };

  console.log('🧪 Testing rate limiter...\n');

  for (let i = 1; i <= 12; i++) {
    try {
      console.log(`📤 Request ${i}...`);
      const response = await axios.post(`${BASE_URL}/buy`, productData, config);
      
      console.log(`✅ Request ${i} successful:`, {
        status: response.status,
        success: response.data.success,
        hasSessionId: !!response.data.id
      });
      
     
      await new Promise(resolve => setTimeout(resolve, 100));
      
    } catch (error) {
      if (error.response) {
        console.log(`❌ Request ${i} failed:`, {
          status: error.response.status,
          message: error.response.data?.message,
          success: error.response.data?.success
        });
        
        if (error.response.status === 429) {
          console.log('🎯 RATE LIMIT TRIGGERED!');
          break;
        }
      } else {
        console.log(`💥 Request ${i} error:`, error.message);
      }
    }
  }
}

testRateLimit();