import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'motion/react';
import { Menu as MenuIcon, X, MapPin, Instagram, Sparkles, Heart, Star, Coffee, ChevronLeft, ChevronRight } from 'lucide-react';
import Masonry from 'react-responsive-masonry';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

// Colores de marca
const colors = {
  fresa: '#FF4D6D',
  mango: '#FFB703',
  matcha: '#2EC4B6',
  crema: '#FFF1E6',
  cafe: '#6B4F4F',
  blanco: '#FFFFFF',
  grisTexto: '#4A4A4A',
  fondoSuave: '#FAF7F4',
};

// Categorías del menú
const categorias = [
  { id: 'destacados', nombre: '⭐ Destacados', emoji: '⭐', color: colors.mango },
  { id: 'tapioca', nombre: '🧋 Tapioca & Yakult', emoji: '🧋', color: colors.matcha },
  { id: 'chamoyadas', nombre: '🥭 Chamoyadas', emoji: '🥭', color: colors.mango },
  { id: 'frappes', nombre: '🧊 Frappés', emoji: '🧊', color: colors.cafe },
  { id: 'matcha', nombre: '🍵 Matcha & Especiales', emoji: '🍵', color: colors.matcha },
  { id: 'sodas', nombre: '🥤 Sodas Italianas', emoji: '🥤', color: colors.fresa },
  { id: 'calientes', nombre: '☕ Bebidas Calientes', emoji: '☕', color: colors.cafe },
  { id: 'crepas-dulces', nombre: '🥞 Crepas Dulces', emoji: '🥞', color: colors.fresa },
  { id: 'crepas-saladas', nombre: '🧀 Crepas Saladas', emoji: '🧀', color: colors.mango },
];

// Datos completos de productos
const productos = [
  // Destacados
  { id: 1, nombre: 'Yakult Blueberries', categoria: 'destacados', precio: '$70', imagen: 'https://images.unsplash.com/photo-1643528988204-bebecb2b8434?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5YWt1bHQlMjBkcmluayUyMGNvbG9yZnVsfGVufDF8fHx8MTc3MjA0OTMyNXww&ixlib=rb-4.1.0&q=80&w=1080', tags: ['Top'], color: '#667BC6' },
  { id: 2, nombre: 'Mango Chamoyada', categoria: 'destacados', precio: '$70', imagen: 'https://images.unsplash.com/photo-1760533536165-ddaf3c79b814?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW5nbyUyMHRyb3BpY2FsJTIwc21vb3RoaWUlMjBkcmlua3xlbnwxfHx8fDE3NzIwNDY0MDh8MA&ixlib=rb-4.1.0&q=80&w=1080', tags: ['Top', 'Natural'], color: colors.mango },
  { id: 3, nombre: 'Strawberry Matcha', categoria: 'destacados', precio: '$85', imagen: 'https://images.unsplash.com/photo-1708572727896-117b5ea25a86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXRjaGElMjBncmVlbiUyMHRlYSUyMGxhdHRlfGVufDF8fHx8MTc3MTk1MzY2NXww&ixlib=rb-4.1.0&q=80&w=1080', tags: ['Top'], color: colors.matcha },
  { id: 4, nombre: 'Taro Cheese Foam', categoria: 'destacados', precio: '$90', imagen: 'https://images.unsplash.com/photo-1681325655248-fddbd7921715?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YXJvJTIwbWlsayUyMHRlYSUyMHB1cnBsZXxlbnwxfHx8fDE3NzIwMDU1NDB8MA&ixlib=rb-4.1.0&q=80&w=1080', tags: ['Top'], color: '#9D4EDD' },
  { id: 5, nombre: 'Crepa Nutella Fresa', categoria: 'destacados', precio: '$95', imagen: 'https://images.unsplash.com/photo-1599034594900-f54069f84a97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVwZXMlMjBkZXNzZXJ0JTIwc3RyYXdiZXJyeXxlbnwxfHx8fDE3NzIwNDkzMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080', tags: ['Top'], color: colors.fresa },
  { id: 6, nombre: 'Frappe Caramel', categoria: 'destacados', precio: '$75', imagen: 'https://images.unsplash.com/photo-1767065703486-32be4d8a0a4b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBmcmFwcGUlMjBjcmVhbXxlbnwxfHx8fDE3NzIwNDY0MDl8MA&ixlib=rb-4.1.0&q=80&w=1080', tags: ['Top'], color: colors.cafe },

  // Tapioca & Yakult
  { id: 7, nombre: 'Yakult Fresa', categoria: 'tapioca', precio: '$70', imagen: 'https://images.unsplash.com/photo-1686638745403-d21193f16b2f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaW5rJTIwc3RyYXdiZXJyeSUyMGRyaW5rJTIwZnJ1aXR8ZW58MXx8fHwxNzcyMDQ2NDA4fDA&ixlib=rb-4.1.0&q=80&w=1080', tags: [], color: colors.fresa },
  { id: 8, nombre: 'Yakult Maracuyá', categoria: 'tapioca', precio: '$70', imagen: 'https://images.unsplash.com/photo-1760533536165-ddaf3c79b814?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW5nbyUyMHRyb3BpY2FsJTIwc21vb3RoaWUlMjBkcmlua3xlbnwxfHx8fDE3NzIwNDY0MDh8MA&ixlib=rb-4.1.0&q=80&w=1080', tags: [], color: colors.mango },
  { id: 9, nombre: 'Yakult Mango', categoria: 'tapioca', precio: '$70', imagen: 'https://images.unsplash.com/photo-1760533536165-ddaf3c79b814?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW5nbyUyMHRyb3BpY2FsJTIwc21vb3RoaWUlMjBkcmlua3xlbnwxfHx8fDE3NzIwNDY0MDh8MA&ixlib=rb-4.1.0&q=80&w=1080', tags: [], color: colors.mango },
  { id: 10, nombre: 'Yakult Uva', categoria: 'tapioca', precio: '$70', imagen: 'https://images.unsplash.com/photo-1688691235462-9f56898799e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwdXJwbGUlMjBiZXJyeSUyMHNtb290aGllfGVufDF8fHx8MTc3MjA0NjQwOXww&ixlib=rb-4.1.0&q=80&w=1080', tags: [], color: '#9D4EDD' },
  { id: 11, nombre: 'Mango Yogurt', categoria: 'tapioca', precio: '$65', imagen: 'https://images.unsplash.com/photo-1760533536165-ddaf3c79b814?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW5nbyUyMHRyb3BpY2FsJTIwc21vb3RoaWUlMjBkcmlua3xlbnwxfHx8fDE3NzIwNDY0MDh8MA&ixlib=rb-4.1.0&q=80&w=1080', tags: ['Natural'], color: colors.mango },
  { id: 12, nombre: 'Fresa Yogurt', categoria: 'tapioca', precio: '$65', imagen: 'https://images.unsplash.com/photo-1686638745403-d21193f16b2f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaW5rJTIwc3RyYXdiZXJyeSUyMGRyaW5rJTIwZnJ1aXR8ZW58MXx8fHwxNzcyMDQ2NDA4fDA&ixlib=rb-4.1.0&q=80&w=1080', tags: ['Natural'], color: colors.fresa },

  // Chamoyadas
  { id: 13, nombre: 'Chamoyada Mango', categoria: 'chamoyadas', precio: '$70', imagen: 'https://images.unsplash.com/photo-1760533536165-ddaf3c79b814?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW5nbyUyMHRyb3BpY2FsJTIwc21vb3RoaWUlMjBkcmlua3xlbnwxfHx8fDE3NzIwNDY0MDh8MA&ixlib=rb-4.1.0&q=80&w=1080', tags: ['Natural'], color: colors.mango },
  { id: 14, nombre: 'Chamoyada Fresa', categoria: 'chamoyadas', precio: '$70', imagen: 'https://images.unsplash.com/photo-1686638745403-d21193f16b2f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaW5rJTIwc3RyYXdiZXJyeSUyMGRyaW5rJTIwZnJ1aXR8ZW58MXx8fHwxNzcyMDQ2NDA4fDA&ixlib=rb-4.1.0&q=80&w=1080', tags: ['Natural'], color: colors.fresa },
  { id: 15, nombre: 'Limonada del Dragón', categoria: 'chamoyadas', precio: '$75', imagen: 'https://images.unsplash.com/photo-1530894649581-58df9294379f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGZydWl0JTIwZHJpbmslMjBzbW9vdGhpZXxlbnwxfHx8fDE3NzIwNDY0MTB8MA&ixlib=rb-4.1.0&q=80&w=1080', tags: ['Nuevo'], color: colors.matcha },

  // Frappés
  { id: 16, nombre: 'Frappé Espresso', categoria: 'frappes', precio: '$65', imagen: 'https://images.unsplash.com/photo-1767065703486-32be4d8a0a4b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBmcmFwcGUlMjBjcmVhbXxlbnwxfHx8fDE3NzIwNDY0MDl8MA&ixlib=rb-4.1.0&q=80&w=1080', tags: [], color: colors.cafe },
  { id: 17, nombre: 'Frappé Caramel', categoria: 'frappes', precio: '$75', imagen: 'https://images.unsplash.com/photo-1767065703486-32be4d8a0a4b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBmcmFwcGUlMjBjcmVhbXxlbnwxfHx8fDE3NzIwNDY0MDl8MA&ixlib=rb-4.1.0&q=80&w=1080', tags: [], color: colors.cafe },
  { id: 18, nombre: 'Frappuccino', categoria: 'frappes', precio: '$70', imagen: 'https://images.unsplash.com/photo-1767065703486-32be4d8a0a4b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBmcmFwcGUlMjBjcmVhbXxlbnwxfHx8fDE3NzIwNDY0MDl8MA&ixlib=rb-4.1.0&q=80&w=1080', tags: [], color: colors.cafe },
  { id: 19, nombre: 'Frappé Moka', categoria: 'frappes', precio: '$75', imagen: 'https://images.unsplash.com/photo-1767065703486-32be4d8a0a4b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBmcmFwcGUlMjBjcmVhbXxlbnwxfHx8fDE3NzIwNDY0MDl8MA&ixlib=rb-4.1.0&q=80&w=1080', tags: [], color: colors.cafe },

  // Matcha & Especiales
  { id: 20, nombre: 'Strawberry Matcha', categoria: 'matcha', precio: '$85', imagen: 'https://images.unsplash.com/photo-1708572727896-117b5ea25a86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXRjaGElMjBncmVlbiUyMHRlYSUyMGxhdHRlfGVufDF8fHx8MTc3MTk1MzY2NXww&ixlib=rb-4.1.0&q=80&w=1080', tags: ['Nuevo'], color: colors.matcha },
  { id: 21, nombre: 'Mango Matcha', categoria: 'matcha', precio: '$85', imagen: 'https://images.unsplash.com/photo-1708572727896-117b5ea25a86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXRjaGElMjBncmVlbiUyMHRlYSUyMGxhdHRlfGVufDF8fHx8MTc3MTk1MzY2NXww&ixlib=rb-4.1.0&q=80&w=1080', tags: [], color: colors.matcha },
  { id: 22, nombre: 'Taro', categoria: 'matcha', precio: '$80', imagen: 'https://images.unsplash.com/photo-1681325655248-fddbd7921715?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YXJvJTIwbWlsayUyMHRlYSUyMHB1cnBsZXxlbnwxfHx8fDE3NzIwMDU1NDB8MA&ixlib=rb-4.1.0&q=80&w=1080', tags: [], color: '#9D4EDD' },
  { id: 23, nombre: 'Taro Cheese Foam', categoria: 'matcha', precio: '$90', imagen: 'https://images.unsplash.com/photo-1686259595794-0bc35a4d6144?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVlc2UlMjBmb2FtJTIwdGVhJTIwZHJpbmt8ZW58MXx8fHwxNzcyMDQ5MzI3fDA&ixlib=rb-4.1.0&q=80&w=1080', tags: [], color: '#9D4EDD' },
  { id: 24, nombre: 'Oreo', categoria: 'matcha', precio: '$75', imagen: 'https://images.unsplash.com/photo-1619158401201-8fa932695178?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmVvJTIwbWlsa3NoYWtlJTIwZHJpbmt8ZW58MXx8fHwxNzcyMDQ5MzI4fDA&ixlib=rb-4.1.0&q=80&w=1080', tags: [], color: '#333' },
  { id: 25, nombre: 'Horchata', categoria: 'matcha', precio: '$60', imagen: 'https://images.unsplash.com/photo-1530894649581-58df9294379f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGZydWl0JTIwZHJpbmslMjBzbW9vdGhpZXxlbnwxfHx8fDE3NzIwNDY0MTB8MA&ixlib=rb-4.1.0&q=80&w=1080', tags: [], color: colors.crema },

  // Sodas Italianas
  { id: 26, nombre: 'Soda Frutos Rojos', categoria: 'sodas', precio: '$55', imagen: 'https://images.unsplash.com/photo-1621539633222-ac2c9af4523c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpdGFsaWFuJTIwc29kYSUyMGNvbG9yZnVsJTIwZHJpbmt8ZW58MXx8fHwxNzcyMDQ5MzI2fDA&ixlib=rb-4.1.0&q=80&w=1080', tags: [], color: colors.fresa },
  { id: 27, nombre: 'Soda Sunset', categoria: 'sodas', precio: '$55', imagen: 'https://images.unsplash.com/photo-1621539633222-ac2c9af4523c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpdGFsaWFuJTIwc29kYSUyMGNvbG9yZnVsJTIwZHJpbmt8ZW58MXx8fHwxNzcyMDQ5MzI2fDA&ixlib=rb-4.1.0&q=80&w=1080', tags: [], color: colors.mango },
  { id: 28, nombre: 'Soda Mango Maracuyá', categoria: 'sodas', precio: '$55', imagen: 'https://images.unsplash.com/photo-1621539633222-ac2c9af4523c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpdGFsaWFuJTIwc29kYSUyMGNvbG9yZnVsJTIwZHJpbmt8ZW58MXx8fHwxNzcyMDQ5MzI2fDA&ixlib=rb-4.1.0&q=80&w=1080', tags: [], color: colors.mango },
  { id: 29, nombre: 'Soda Strawberry Mango', categoria: 'sodas', precio: '$55', imagen: 'https://images.unsplash.com/photo-1621539633222-ac2c9af4523c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpdGFsaWFuJTIwc29kYSUyMGNvbG9yZnVsJTIwZHJpbmt8ZW58MXx8fHwxNzcyMDQ5MzI2fDA&ixlib=rb-4.1.0&q=80&w=1080', tags: [], color: colors.fresa },

  // Bebidas Calientes
  { id: 30, nombre: 'Espresso', categoria: 'calientes', precio: '$40', imagen: 'https://images.unsplash.com/photo-1503240700317-f9df07c1e79f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3QlMjBsYXR0ZSUyMGNvZmZlZSUyMGFydHxlbnwxfHx8fDE3NzIwNDkzMjd8MA&ixlib=rb-4.1.0&q=80&w=1080', tags: [], color: colors.cafe },
  { id: 31, nombre: 'Cappuccino', categoria: 'calientes', precio: '$50', imagen: 'https://images.unsplash.com/photo-1503240700317-f9df07c1e79f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3QlMjBsYXR0ZSUyMGNvZmZlZSUyMGFydHxlbnwxfHx8fDE3NzIwNDkzMjd8MA&ixlib=rb-4.1.0&q=80&w=1080', tags: [], color: colors.cafe },
  { id: 32, nombre: 'Latte', categoria: 'calientes', precio: '$55', imagen: 'https://images.unsplash.com/photo-1503240700317-f9df07c1e79f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3QlMjBsYXR0ZSUyMGNvZmZlZSUyMGFydHxlbnwxfHx8fDE3NzIwNDkzMjd8MA&ixlib=rb-4.1.0&q=80&w=1080', tags: [], color: colors.cafe },
  { id: 33, nombre: 'Latte Cajeta', categoria: 'calientes', precio: '$60', imagen: 'https://images.unsplash.com/photo-1503240700317-f9df07c1e79f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3QlMjBsYXR0ZSUyMGNvZmZlZSUyMGFydHxlbnwxfHx8fDE3NzIwNDkzMjd8MA&ixlib=rb-4.1.0&q=80&w=1080', tags: [], color: colors.cafe },

  // Crepas Dulces
  { id: 34, nombre: 'Crepa Nutella', categoria: 'crepas-dulces', precio: '$75', imagen: 'https://images.unsplash.com/photo-1599034594900-f54069f84a97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVwZXMlMjBkZXNzZXJ0JTIwc3RyYXdiZXJyeXxlbnwxfHx8fDE3NzIwNDkzMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080', tags: [], color: colors.cafe },
  { id: 35, nombre: 'Crepa Lechera', categoria: 'crepas-dulces', precio: '$70', imagen: 'https://images.unsplash.com/photo-1599034594900-f54069f84a97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVwZXMlMjBkZXNzZXJ0JTIwc3RyYXdiZXJyeXxlbnwxfHx8fDE3NzIwNDkzMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080', tags: [], color: colors.crema },
  { id: 36, nombre: 'Crepa Nutella Fresa', categoria: 'crepas-dulces', precio: '$95', imagen: 'https://images.unsplash.com/photo-1599034594900-f54069f84a97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVwZXMlMjBkZXNzZXJ0JTIwc3RyYXdiZXJyeXxlbnwxfHx8fDE3NzIwNDkzMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080', tags: ['Top'], color: colors.fresa },
  { id: 37, nombre: 'Crepa Nutella Plátano', categoria: 'crepas-dulces', precio: '$95', imagen: 'https://images.unsplash.com/photo-1599034594900-f54069f84a97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVwZXMlMjBkZXNzZXJ0JTIwc3RyYXdiZXJyeXxlbnwxfHx8fDE3NzIwNDkzMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080', tags: [], color: colors.mango },

  // Crepas Saladas
  { id: 38, nombre: 'Crepa 2 Quesos', categoria: 'crepas-saladas', precio: '$70', imagen: 'https://images.unsplash.com/photo-1674526485741-6b886f3d39ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYXZvcnklMjBjcmVwZSUyMGNoZWVzZSUyMGhhbXxlbnwxfHx8fDE3NzIwNDkzMjh8MA&ixlib=rb-4.1.0&q=80&w=1080', tags: [], color: colors.mango },
  { id: 39, nombre: 'Crepa Jamón y Queso', categoria: 'crepas-saladas', precio: '$75', imagen: 'https://images.unsplash.com/photo-1674526485741-6b886f3d39ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYXZvcnklMjBjcmVwZSUyMGNoZWVzZSUyMGhhbXxlbnwxfHx8fDE3NzIwNDkzMjh8MA&ixlib=rb-4.1.0&q=80&w=1080', tags: [], color: colors.mango },
];

// Imágenes para galería
const galeria = [
  'https://images.unsplash.com/photo-1671659420749-d56efede6df4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidWJibGUlMjB0ZWElMjBib2JhJTIwY29sb3JmdWwlMjBkcmlua3xlbnwxfHx8fDE3NzIwNDY0MDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1750449320139-6dfce19baccd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMGRyaW5rcyUyMGNhZmV8ZW58MXx8fHwxNzcyMDQ2NDEwfDA&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1686638745403-d21193f16b2f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaW5rJTIwc3RyYXdiZXJyeSUyMGRyaW5rJTIwZnJ1aXR8ZW58MXx8fHwxNzcyMDQ2NDA4fDA&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1708572727896-117b5ea25a86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXRjaGElMjBncmVlbiUyMHRlYSUyMGxhdHRlfGVufDF8fHx8MTc3MTk1MzY2NXww&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1760533536165-ddaf3c79b814?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW5nbyUyMHRyb3BpY2FsJTIwc21vb3RoaWUlMjBkcmlua3xlbnwxfHx8fDE3NzIwNDY0MDh8MA&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1688691235462-9f56898799e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwdXJwbGUlMjBiZXJyeSUyMHNtb290aGllfGVufDF8fHx8MTc3MjA0NjQwOXww&ixlib=rb-4.1.0&q=80&w=1080',
];

// Componente de Navbar
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-center"
          >
            <h1
              className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent"
              style={{
                backgroundImage: `linear-gradient(135deg, ${colors.fresa} 0%, ${colors.mango} 100%)`,
                fontFamily: 'Playfair Display, serif',
              }}
            >
              Tapioki
            </h1>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#menu" className="text-sm font-medium hover:text-pink-500 transition-colors" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Menú
            </a>
            <a href="#experiencia" className="text-sm font-medium hover:text-pink-500 transition-colors" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Nosotros
            </a>
            <a href="#galeria" className="text-sm font-medium hover:text-pink-500 transition-colors" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Galería
            </a>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2.5 rounded-full text-white font-medium shadow-lg"
              style={{
                background: `linear-gradient(135deg, ${colors.fresa} 0%, ${colors.mango} 100%)`,
                fontFamily: 'Poppins, sans-serif',
              }}
            >
              <MapPin className="inline-block w-4 h-4 mr-2" />
              Ubicación
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-white border-t"
        >
          <div className="px-4 py-6 space-y-4">
            <a href="#menu" className="block text-base font-medium hover:text-pink-500 transition-colors" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Menú
            </a>
            <a href="#experiencia" className="block text-base font-medium hover:text-pink-500 transition-colors" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Nosotros
            </a>
            <a href="#galeria" className="block text-base font-medium hover:text-pink-500 transition-colors" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Galería
            </a>
            <button
              className="w-full px-6 py-3 rounded-full text-white font-medium shadow-lg"
              style={{
                background: `linear-gradient(135deg, ${colors.fresa} 0%, ${colors.mango} 100%)`,
                fontFamily: 'Poppins, sans-serif',
              }}
            >
              <MapPin className="inline-block w-4 h-4 mr-2" />
              Ubicación
            </button>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}

// Componente de Doodle flotante
function FloatingDoodle({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ y: 0 }}
      animate={{
        y: [0, -10, 0],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: 'easeInOut',
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}

// Productos destacados para el Hero
const productosHero = [
  {
    nombre: 'Fresa Bubble Tea',
    subtitulo: 'Bubble Tea',
    descripcion: 'La explosión de sabor que estabas buscando. Fresco, vibrante y',
    palabraClave: 'cremoso',
    imagen: 'https://images.unsplash.com/photo-1686638745403-d21193f16b2f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaW5rJTIwc3RyYXdiZXJyeSUyMGRyaW5rJTIwZnJ1aXR8ZW58MXx8fHwxNzcyMDQ2NDA4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    colorPrimario: colors.fresa,
    colorSecundario: colors.mango,
    badge: '100% Fruta Natural',
  },
  {
    nombre: 'Mango',
    subtitulo: 'Chamoyada',
    descripcion: 'Dulce, picante y refrescante. Una experiencia tropical',
    palabraClave: 'auténtica',
    imagen: 'https://images.unsplash.com/photo-1760533536165-ddaf3c79b814?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW5nbyUyMHRyb3BpY2FsJTIwc21vb3RoaWUlMjBkcmlua3xlbnwxfHx8fDE3NzIwNDY0MDh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    colorPrimario: colors.mango,
    colorSecundario: colors.fresa,
    badge: 'Con Fruta Natural',
  },
  {
    nombre: 'Strawberry',
    subtitulo: 'Matcha',
    descripcion: 'La combinación perfecta entre lo tradicional y lo moderno.',
    palabraClave: 'Irresistible',
    imagen: 'https://images.unsplash.com/photo-1708572727896-117b5ea25a86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXRjaGElMjBncmVlbiUyMHRlYSUyMGxhdHRlfGVufDF8fHx8MTc3MTk1MzY2NXww&ixlib=rb-4.1.0&q=80&w=1080',
    colorPrimario: colors.matcha,
    colorSecundario: colors.fresa,
    badge: 'Matcha Premium',
  },
  {
    nombre: 'Taro',
    subtitulo: 'Cheese Foam',
    descripcion: 'Suave, cremoso y con un toque de magia púrpura que te encantará.',
    palabraClave: 'Único',
    imagen: 'https://images.unsplash.com/photo-1681325655248-fddbd7921715?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YXJvJTIwbWlsayUyMHRlYSUyMHB1cnBsZXxlbnwxfHx8fDE3NzIwMDU1NDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    colorPrimario: '#9D4EDD',
    colorSecundario: colors.matcha,
    badge: 'Cheese Foam',
  },
  {
    nombre: 'Yakult',
    subtitulo: 'Blueberries',
    descripcion: 'Probióticos y antioxidantes en cada sorbo. Delicioso y',
    palabraClave: 'saludable',
    imagen: 'https://images.unsplash.com/photo-1643528988204-bebecb2b8434?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5YWt1bHQlMjBkcmluayUyMGNvbG9yZnVsfGVufDF8fHx8MTc3MjA0OTMyNXww&ixlib=rb-4.1.0&q=80&w=1080',
    colorPrimario: '#667BC6',
    colorSecundario: colors.matcha,
    badge: 'Con Yakult',
  },
];

// Componente Hero
function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [productoActual, setProductoActual] = useState(0);
  const [isChanging, setIsChanging] = useState(false);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  const productoMostrado = productosHero[productoActual];

  // Auto-rotate products
  useEffect(() => {
    const interval = setInterval(() => {
      setIsChanging(true);
      setTimeout(() => {
        setProductoActual((prev) => (prev + 1) % productosHero.length);
        setIsChanging(false);
      }, 300);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleDotClick = (index: number) => {
    if (index !== productoActual) {
      setIsChanging(true);
      setTimeout(() => {
        setProductoActual(index);
        setIsChanging(false);
      }, 300);
    }
  };

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden" style={{ backgroundColor: colors.fondoSuave, position: 'relative' }}>
      {/* Decorative Circles */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-20"
          style={{ background: `radial-gradient(circle, ${productoMostrado.colorPrimario} 0%, transparent 70%)` }}
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [90, 0, 90],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
          className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full opacity-20"
          style={{ background: `radial-gradient(circle, ${productoMostrado.colorSecundario} 0%, transparent 70%)` }}
        />
      </div>

      <motion.div style={{ y, opacity }} className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Contenido Textual */}
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: isChanging ? 0 : 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="inline-block mb-6"
            >
              <span
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium"
                style={{
                  backgroundColor: colors.crema,
                  color: colors.grisTexto,
                  fontFamily: 'Poppins, sans-serif',
                }}
              >
                <Sparkles className="w-4 h-4" style={{ color: productoMostrado.colorPrimario }} />
                {productoMostrado.badge}
              </span>
            </motion.div>

            <motion.h2
              key={`titulo-${productoActual}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: isChanging ? 0 : 1, y: isChanging ? -30 : 0 }}
              transition={{ duration: 0.3 }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl mb-6"
              style={{
                fontFamily: 'Playfair Display, serif',
                color: colors.grisTexto,
                lineHeight: 1.1,
              }}
            >
              {productoMostrado.nombre}
              <br />
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: `linear-gradient(135deg, ${productoMostrado.colorPrimario} 0%, ${productoMostrado.colorSecundario} 100%)`,
                }}
              >
                {productoMostrado.subtitulo}
              </span>
            </motion.h2>

            <motion.p
              key={`desc-${productoActual}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: isChanging ? 0 : 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="text-lg sm:text-xl mb-8 max-w-md mx-auto lg:mx-0"
              style={{
                fontFamily: 'Poppins, sans-serif',
                color: colors.grisTexto,
              }}
            >
              {productoMostrado.descripcion}{' '}
              <span style={{ fontFamily: 'Pacifico, cursive', color: productoMostrado.colorPrimario }}>{productoMostrado.palabraClave}</span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: isChanging ? 0 : 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto px-8 py-4 rounded-full text-white text-lg font-semibold shadow-2xl"
                style={{
                  background: `linear-gradient(135deg, ${productoMostrado.colorPrimario} 0%, ${productoMostrado.colorSecundario} 100%)`,
                  fontFamily: 'Poppins, sans-serif',
                }}
              >
                Ver Menú Completo
              </motion.button>

              {/* Indicadores de producto */}
              <div className="flex gap-2">
                {productosHero.map((_, index) => (
                  <motion.button
                    key={index}
                    onClick={() => handleDotClick(index)}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-2.5 h-2.5 rounded-full transition-all duration-300"
                    style={{
                      backgroundColor: index === productoActual ? productoMostrado.colorPrimario : colors.grisClaro,
                      width: index === productoActual ? '24px' : '10px',
                    }}
                  />
                ))}
              </div>
            </motion.div>

            {/* Doodles flotantes */}
            <div className="hidden lg:block">
              <FloatingDoodle delay={0}>
                <Star
                  className="absolute -top-12 right-32 w-8 h-8"
                  style={{ color: productoMostrado.colorSecundario }}
                  fill={productoMostrado.colorSecundario}
                />
              </FloatingDoodle>
              <FloatingDoodle delay={0.5}>
                <Heart
                  className="absolute top-24 -right-8 w-10 h-10"
                  style={{ color: productoMostrado.colorPrimario }}
                  fill={productoMostrado.colorPrimario}
                />
              </FloatingDoodle>
            </div>
          </div>

          {/* Imagen de Bebida */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="relative"
          >
            <motion.div
              animate={{
                y: [0, -20, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="relative z-10"
            >
              <motion.img
                key={`img-${productoActual}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: isChanging ? 0 : 1, scale: isChanging ? 0.9 : 1 }}
                transition={{ duration: 0.3 }}
                src={productoMostrado.imagen}
                alt={`${productoMostrado.nombre} ${productoMostrado.subtitulo}`}
                className="w-full max-w-md mx-auto rounded-3xl shadow-2xl"
              />
            </motion.div>

            {/* Decorative Doodles */}
            <FloatingDoodle delay={0.2}>
              <div className="absolute -top-8 -left-8 w-24 h-24 rounded-full opacity-50" style={{ background: productoMostrado.colorPrimario }} />
            </FloatingDoodle>
            <FloatingDoodle delay={0.8}>
              <div className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full opacity-30" style={{ background: productoMostrado.colorSecundario }} />
            </FloatingDoodle>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

// Componente de Card de Producto
function ProductCard({ producto, index, isFavorite, onToggleFavorite }: { 
  producto: typeof productos[0]; 
  index: number;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.05, duration: 0.5 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative group cursor-pointer"
    >
      <motion.div
        whileHover={{ scale: 1.06, y: -8 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="relative overflow-hidden rounded-3xl bg-white shadow-lg"
        style={{
          boxShadow: isHovered ? `0 20px 60px -12px ${producto.color}40` : '0 10px 30px -5px rgba(0,0,0,0.1)',
        }}
      >
        {/* Imagen */}
        <div className="relative aspect-[3/4] overflow-hidden">
          <img
            src={producto.imagen}
            alt={producto.nombre}
            className="w-full h-full object-cover"
          />
          
          {/* Overlay en hover */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex items-end justify-center pb-8"
          >
            <motion.button
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: isHovered ? 0 : 20, opacity: isHovered ? 1 : 0 }}
              transition={{ delay: 0.1 }}
              className="px-6 py-3 bg-white text-gray-900 rounded-full font-semibold shadow-lg hover:shadow-xl"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              Ver Detalle
            </motion.button>
          </motion.div>

          {/* Tags */}
          <div className="absolute top-4 left-4 flex gap-2">
            {producto.tags.map((tag, i) => (
              <span
                key={i}
                className="px-3 py-1.5 rounded-full text-xs font-semibold text-white backdrop-blur-md"
                style={{
                  backgroundColor: `${producto.color}dd`,
                  fontFamily: 'Poppins, sans-serif',
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Favorito */}
          <motion.button
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(producto.id);
            }}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-lg"
          >
            <motion.div
              animate={{ scale: isFavorite ? [1, 1.3, 1] : 1 }}
              transition={{ duration: 0.3 }}
            >
              <Heart
                className="w-5 h-5 transition-colors"
                style={{ color: isFavorite ? colors.fresa : colors.grisTexto }}
                fill={isFavorite ? colors.fresa : 'none'}
              />
            </motion.div>
          </motion.button>
        </div>

        {/* Info */}
        <div className="p-5">
          <h3
            className="text-xl mb-2 line-clamp-1"
            style={{
              fontFamily: 'Playfair Display, serif',
              color: colors.grisTexto,
            }}
          >
            {producto.nombre}
          </h3>
          <div className="flex items-center justify-between">
            <span
              className="text-2xl font-bold"
              style={{
                color: producto.color,
                fontFamily: 'Poppins, sans-serif',
              }}
            >
              {producto.precio}
            </span>
            <span
              className="text-xs font-medium px-3 py-1 rounded-full"
              style={{
                backgroundColor: `${producto.color}15`,
                color: producto.color,
                fontFamily: 'Poppins, sans-serif',
              }}
            >
              {categorias.find(c => c.id === producto.categoria)?.emoji}
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// Custom Arrow Components para el carrusel
function NextArrow({ onClick, color }: { onClick?: () => void; color: string }) {
  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
      className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-14 h-14 rounded-full flex items-center justify-center shadow-xl backdrop-blur-sm"
      style={{
        backgroundColor: `${color}dd`,
      }}
    >
      <ChevronRight className="w-8 h-8 text-white" />
    </motion.button>
  );
}

function PrevArrow({ onClick, color }: { onClick?: () => void; color: string }) {
  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
      className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-14 h-14 rounded-full flex items-center justify-center shadow-xl backdrop-blur-sm"
      style={{
        backgroundColor: `${color}dd`,
      }}
    >
      <ChevronLeft className="w-8 h-8 text-white" />
    </motion.button>
  );
}

// Componente de Menú
function Menu() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [categoriaActiva, setCategoriaActiva] = useState('destacados');
  const [currentSlide, setCurrentSlide] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const productosFiltrados = productos.filter(p => p.categoria === categoriaActiva);
  const categoriaActual = categorias.find(c => c.id === categoriaActiva);

  const settings = {
    className: "center",
    centerMode: true,
    infinite: true,
    centerPadding: "0px",
    slidesToShow: 3,
    speed: 500,
    beforeChange: (_: number, next: number) => setCurrentSlide(next),
    nextArrow: <NextArrow color={categoriaActual?.color || colors.fresa} />,
    prevArrow: <PrevArrow color={categoriaActual?.color || colors.fresa} />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          centerPadding: "0px",
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          centerPadding: "60px",
        }
      }
    ]
  };

  return (
    <section id="menu" ref={ref} className="py-16 md:py-24 relative overflow-hidden" style={{ backgroundColor: colors.blanco }}>
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-5" style={{ background: `radial-gradient(circle, ${colors.fresa} 0%, transparent 70%)` }} />
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full opacity-5" style={{ background: `radial-gradient(circle, ${colors.matcha} 0%, transparent 70%)` }} />

      <div className="max-w-7xl mx-auto relative z-10 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <motion.h2
            className="text-4xl sm:text-5xl md:text-6xl mb-4"
            style={{
              fontFamily: 'Playfair Display, serif',
              color: colors.grisTexto,
            }}
          >
            Nuestro{' '}
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: `linear-gradient(135deg, ${colors.fresa} 0%, ${colors.matcha} 100%)`,
              }}
            >
              Menú
            </span>
          </motion.h2>
          <p
            className="text-lg max-w-2xl mx-auto"
            style={{
              fontFamily: 'Poppins, sans-serif',
              color: colors.grisTexto,
            }}
          >
            Explora nuestras bebidas y crepas hechas con{' '}
            <span style={{ fontFamily: 'Pacifico, cursive', color: colors.fresa }}>ingredientes frescos</span>
          </p>
        </motion.div>

        {/* Filtros de Categorías */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="mb-16"
        >
          <div
            ref={scrollContainerRef}
            className="flex gap-3 overflow-x-auto pb-4 justify-center scrollbar-hide"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
            }}
          >
            {categorias.map((categoria, index) => (
              <motion.button
                key={categoria.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setCategoriaActiva(categoria.id);
                  setCurrentSlide(0);
                }}
                className="flex-shrink-0 px-6 py-3 rounded-full font-medium transition-all duration-300 whitespace-nowrap"
                style={{
                  backgroundColor: categoriaActiva === categoria.id ? categoria.color : colors.fondoSuave,
                  color: categoriaActiva === categoria.id ? colors.blanco : colors.grisTexto,
                  fontFamily: 'Poppins, sans-serif',
                  boxShadow: categoriaActiva === categoria.id ? `0 8px 20px -4px ${categoria.color}40` : 'none',
                }}
              >
                <span className="mr-2">{categoria.emoji}</span>
                {categoria.nombre.replace(categoria.emoji, '').trim()}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Carrusel de Productos */}
        <motion.div
          key={categoriaActiva}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="carousel-container"
        >
          <style>
            {`
              .carousel-container .slick-slide {
                transition: all 0.5s ease;
                padding: 0 15px;
              }
              .carousel-container .slick-slide > div {
                display: flex;
                justify-content: center;
              }
              .carousel-container .slick-center .carousel-item {
                transform: scale(1);
                filter: blur(0px);
                opacity: 1;
              }
              .carousel-container .slick-slide:not(.slick-center) .carousel-item {
                transform: scale(0.75);
                filter: blur(4px);
                opacity: 0.5;
              }
              .carousel-container .slick-list {
                overflow: visible;
              }
              .carousel-container {
                position: relative;
                padding: 40px 0;
              }
            `}
          </style>
          
          {productosFiltrados.length > 0 ? (
            <Slider {...settings}>
              {productosFiltrados.map((producto) => (
                <div key={producto.id}>
                  <div className="carousel-item transition-all duration-500">
                    <div
                      className="relative mx-auto max-w-sm rounded-3xl bg-white shadow-2xl overflow-hidden"
                      style={{
                        boxShadow: `0 20px 60px -12px ${producto.color}40`,
                      }}
                    >
                      {/* Imagen */}
                      <div className="relative aspect-[3/4] overflow-hidden">
                        <img
                          src={producto.imagen}
                          alt={producto.nombre}
                          className="w-full h-full object-cover"
                        />
                        
                        {/* Tags */}
                        {producto.tags.length > 0 && (
                          <div className="absolute top-4 left-4 flex gap-2">
                            {producto.tags.map((tag, i) => (
                              <span
                                key={i}
                                className="px-3 py-1.5 rounded-full text-xs font-semibold text-white backdrop-blur-md"
                                style={{
                                  backgroundColor: `${producto.color}dd`,
                                  fontFamily: 'Poppins, sans-serif',
                                }}
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}

                        {/* Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      </div>

                      {/* Info */}
                      <div className="p-6">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <h3
                              className="text-2xl mb-1"
                              style={{
                                fontFamily: 'Playfair Display, serif',
                                color: colors.grisTexto,
                              }}
                            >
                              {producto.nombre}
                            </h3>
                            <span
                              className="text-xs font-medium px-3 py-1 rounded-full inline-block"
                              style={{
                                backgroundColor: `${producto.color}15`,
                                color: producto.color,
                                fontFamily: 'Poppins, sans-serif',
                              }}
                            >
                              {categorias.find(c => c.id === producto.categoria)?.emoji} {categorias.find(c => c.id === producto.categoria)?.nombre.replace(categorias.find(c => c.id === producto.categoria)?.emoji || '', '').trim()}
                            </span>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <span
                            className="text-3xl font-bold"
                            style={{
                              color: producto.color,
                              fontFamily: 'Poppins, sans-serif',
                            }}
                          >
                            {producto.precio}
                          </span>
                          
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="w-12 h-12 rounded-full flex items-center justify-center shadow-lg"
                            style={{
                              background: `linear-gradient(135deg, ${producto.color} 0%, ${producto.color}dd 100%)`,
                            }}
                          >
                            <Heart className="w-5 h-5 text-white" />
                          </motion.button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </Slider>
          ) : (
            <div className="text-center py-12">
              <p
                className="text-lg"
                style={{
                  fontFamily: 'Poppins, sans-serif',
                  color: colors.grisTexto,
                }}
              >
                No hay productos en esta categoría
              </p>
            </div>
          )}
        </motion.div>

        {/* Contador */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <p
            className="text-sm"
            style={{
              fontFamily: 'Poppins, sans-serif',
              color: colors.grisTexto,
            }}
          >
            {productosFiltrados.length} productos disponibles • Desliza para explorar
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// Componente Experiencia
function Experiencia() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const features = [
    { icon: <Sparkles className="w-8 h-8" />, text: '100% Fruta Natural', color: colors.fresa },
    { icon: <Heart className="w-8 h-8" />, text: 'Hecho con Amor', color: colors.mango },
    { icon: <Star className="w-8 h-8" />, text: 'Recetas Únicas', color: colors.matcha },
    { icon: <Coffee className="w-8 h-8" />, text: 'Ambiente Acogedor', color: colors.cafe },
  ];

  return (
    <section
      id="experiencia"
      ref={ref}
      className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
      style={{ backgroundColor: colors.fondoSuave }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Contenido */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2
              className="text-4xl sm:text-5xl md:text-6xl mb-6"
              style={{
                fontFamily: 'Playfair Display, serif',
                color: colors.grisTexto,
              }}
            >
              La Experiencia
              <br />
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: `linear-gradient(135deg, ${colors.mango} 0%, ${colors.matcha} 100%)`,
                }}
              >
                Tapioki
              </span>
            </h2>
            <p
              className="text-lg mb-8"
              style={{
                fontFamily: 'Poppins, sans-serif',
                color: colors.grisTexto,
              }}
            >
              En Tapioki creemos que cada bebida debe ser una obra de arte. Combinamos ingredientes frescos, recetas innovadoras y mucho amor para crear momentos inolvidables.
            </p>

            <div className="grid grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="flex flex-col items-center text-center p-4 rounded-2xl bg-white/50 backdrop-blur-sm"
                >
                  <div className="mb-3" style={{ color: feature.color }}>
                    {feature.icon}
                  </div>
                  <span
                    className="text-sm font-medium"
                    style={{
                      fontFamily: 'Poppins, sans-serif',
                      color: colors.grisTexto,
                    }}
                  >
                    {feature.text}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Imagen */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1750449320139-6dfce19baccd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMGRyaW5rcyUyMGNhZmV8ZW58MXx8fHwxNzcyMDQ2NDEwfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Experiencia Tapioki"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>

            {/* Floating Elements */}
            <FloatingDoodle delay={0.3}>
              <div
                className="absolute -top-6 -right-6 w-24 h-24 rounded-full opacity-60"
                style={{ background: colors.matcha }}
              />
            </FloatingDoodle>
            <FloatingDoodle delay={0.7}>
              <div
                className="absolute -bottom-6 -left-6 w-20 h-20 rounded-full opacity-60"
                style={{ background: colors.fresa }}
              />
            </FloatingDoodle>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Componente Galería
function Galeria() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [columns, setColumns] = useState(4);

  useEffect(() => {
    const updateColumns = () => {
      if (window.innerWidth < 768) {
        setColumns(2);
      } else if (window.innerWidth < 1024) {
        setColumns(3);
      } else {
        setColumns(4);
      }
    };

    updateColumns();
    window.addEventListener('resize', updateColumns);
    return () => window.removeEventListener('resize', updateColumns);
  }, []);

  return (
    <section
      id="galeria"
      ref={ref}
      className="py-16 md:py-24 px-4 sm:px-6 lg:px-8"
      style={{ backgroundColor: colors.blanco }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2
            className="text-4xl sm:text-5xl md:text-6xl mb-4"
            style={{
              fontFamily: 'Playfair Display, serif',
              color: colors.grisTexto,
            }}
          >Comparte tu <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: `linear-gradient(135deg, ${colors.fresa} 0%, ${colors.mango} 100%)`,
              }}
            >Experiencia</span></h2>
          <p
            className="text-lg mb-8"
            style={{
              fontFamily: 'Poppins, sans-serif',
              color: colors.grisTexto,
            }}
          >Muéstranos tu experiencia con <span style={{ fontFamily: 'Pacifico, cursive', color: colors.matcha }}>#Tapioki</span></p>
        </motion.div>

        {/* Masonry Grid */}
        <Masonry columnsCount={columns} gutter="16px">
          {galeria.map((imagen, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.05 }}
              className="relative group cursor-pointer overflow-hidden rounded-2xl"
            >
              <img src={imagen} alt={`Galería ${index + 1}`} className="w-full h-auto" />
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-center justify-center"
              >
                <Instagram className="w-12 h-12 text-white" />
              </motion.div>
            </motion.div>
          ))}
        </Masonry>

        {/* Instagram Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full text-white font-semibold shadow-2xl"
            style={{
              background: 'linear-gradient(135deg, #f09433 0%,#e6683c 25%,#dc2743 50%,#cc2366 75%,#bc1888 100%)',
              fontFamily: 'Poppins, sans-serif',
            }}
          >
            <Instagram className="w-5 h-5" />
            Síguenos en Instagram
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}

// Componente CTA Final
function CTAFinal() {
  return (
    <section
      className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden"
      style={{
        background: `linear-gradient(135deg, ${colors.fresa} 0%, ${colors.mango} 50%, ${colors.matcha} 100%)`,
      }}
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.5, 1],
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute top-0 left-0 w-96 h-96 rounded-full bg-white/10 blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.5, 1, 1.5],
            x: [0, -100, 0],
            y: [0, 50, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
          className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-white/10 blur-3xl"
        />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <FloatingDoodle delay={0}>
          <Sparkles className="w-12 h-12 text-white mx-auto mb-6" />
        </FloatingDoodle>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white mb-6"
          style={{
            fontFamily: 'Playfair Display, serif',
          }}
        >
          ¿Listo para tu próxima{' '}
          <span style={{ fontFamily: 'Pacifico, cursive' }}>aventura</span> de sabor?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-xl md:text-2xl text-white/90 mb-12"
          style={{
            fontFamily: 'Poppins, sans-serif',
          }}
        >
          Visítanos en Cuernavaca y descubre por qué somos la cafetería más instagrameable de la ciudad
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="w-full sm:w-auto px-10 py-5 bg-white text-lg font-bold rounded-full shadow-2xl"
            style={{
              color: colors.fresa,
              fontFamily: 'Poppins, sans-serif',
            }}
          >
            <MapPin className="inline-block w-5 h-5 mr-2" />
            Ver Ubicación
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="w-full sm:w-auto px-10 py-5 bg-white/20 backdrop-blur-md text-white text-lg font-bold rounded-full border-2 border-white shadow-2xl"
            style={{
              fontFamily: 'Poppins, sans-serif',
            }}
          >
            Hacer Pedido
          </motion.button>
        </motion.div>

        {/* Floating Doodles */}
        <div className="hidden md:block">
          <FloatingDoodle delay={0.5}>
            <Heart className="absolute top-0 left-1/4 w-16 h-16 text-white/50" fill="white" />
          </FloatingDoodle>
          <FloatingDoodle delay={1}>
            <Star className="absolute bottom-0 right-1/4 w-12 h-12 text-white/50" fill="white" />
          </FloatingDoodle>
        </div>
      </div>
    </section>
  );
}

// Componente Principal
export default function App() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: colors.fondoSuave }}>
      <Navbar />
      <Hero />
      <Menu />
      <Experiencia />
      <Galeria />
      <CTAFinal />
    </div>
  );
}
