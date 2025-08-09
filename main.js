import axios from "axios";
import https from 'node:https'
import dotenv from 'dotenv';

// Cargar variables de entorno
dotenv.config();

// API keys de WooCommerce
const consumerKey = process.env.CONSUMER_KEY;
const consumerSecret = process.env.CONSUMER_SECRET;

// URL base de tu tienda
const baseUrl = process.env.BASE_URL;

async function obtenerPedidos() {
  try {
    const response = await axios.get(`${baseUrl}/orders`, {
      auth: {
        username: consumerKey,
        password: consumerSecret
      },
      httpsAgent: new https.Agent({ rejectUnauthorized: false })
    });

    return response.data
  } catch (error) {
    console.error("Error al obtener pedidos:", error.response?.data || error.message);
  }
}

const pedidos = await obtenerPedidos();
console.log(pedidos)
