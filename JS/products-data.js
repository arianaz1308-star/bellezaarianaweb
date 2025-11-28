// ===== BASE DE DATOS DE PRODUCTOS =====

const productsData = {
    'cosrx-snail-mucin': {
        id: 'cosrx-snail-mucin',
        name: 'COSRX Advanced Snail 96 Mucin Power Essence',
        category: 'Esencia Facial • Hidratación',
        price: 24.99,
        image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
        rating: 4.8,
        reviews: 2847,
        description: 'Esta esencia ligera y nutritiva contiene 96.3% de filtrado de secreción de caracol para reparar y rejuvenecer la piel desde el interior. Mejora la elasticidad, hidrata profundamente y ayuda a reducir la apariencia de líneas finas y cicatrices de acné.',
        benefits: [
            '✨ Hidratación profunda y duradera',
            '🌟 Mejora la textura y elasticidad de la piel',
            '💧 Repara y calma la piel dañada',
            '🎯 Reduce cicatrices y marcas de acné',
            '🌿 Libre de parabenos y fragancias artificiales'
        ],
        usage: 'Después de la limpieza y tónico, aplica 2-3 gotas en el rostro y cuello. Palmea suavemente hasta su completa absorción.'
    },
    'laneige-water-mask': {
        id: 'laneige-water-mask',
        name: 'LANEIGE Water Sleeping Mask 70ml',
        category: 'Mascarilla Nocturna • Hidratación',
        price: 32.50,
        image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
        rating: 4.7,
        reviews: 3521,
        description: 'Esta mascarilla nocturna de hidratación intensiva utiliza la tecnología Hydro Ionized Mineral Water™ para proporcionar una hidratación profunda mientras duermes. Despierta con una piel radiante, suave y revitalizada.',
        benefits: [
            '💧 Hidratación intensiva durante la noche',
            '✨ Piel más luminosa y radiante al despertar',
            '🌙 Textura gel refrescante y ligera',
            '🌸 Aroma relajante de lavanda',
            '💎 Fortalece la barrera cutánea'
        ],
        usage: 'Como último paso de tu rutina nocturna, aplica una capa generosa en el rostro. Deja actuar toda la noche y enjuaga por la mañana.'
    },
    'innisfree-green-tea': {
        id: 'innisfree-green-tea',
        name: 'INNISFREE Green Tea Hydrating Amino Acid Cleansing Foam',
        category: 'Limpiador Facial • Hidratación',
        price: 15.99,
        image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
        rating: 4.6,
        reviews: 1892,
        description: 'Limpiador facial suave enriquecido con té verde fresco de Jeju y aminoácidos. Limpia profundamente sin resecar, dejando la piel hidratada, fresca y equilibrada.',
        benefits: [
            '🍃 Té verde orgánico de la isla de Jeju',
            '💚 Limpieza profunda sin resecar',
            '💧 Mantiene la hidratación natural',
            '🌿 Aminoácidos nutritivos',
            '✨ Espuma rica y cremosa'
        ],
        usage: 'Humedece el rostro, aplica una pequeña cantidad y masajea suavemente en movimientos circulares. Enjuaga con agua tibia.'
    },
    'etude-water-tint': {
        id: 'etude-water-tint',
        name: 'ETUDE Dear Darling Water Gel Tint',
        category: 'Tinte Labial • Maquillaje',
        price: 12.75,
        image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
        rating: 4.5,
        reviews: 2156,
        description: 'Tinte labial de textura gel acuosa que proporciona un color vibrante y duradero con acabado jugoso. Fórmula ligera que hidrata los labios mientras aporta un toque de color natural.',
        benefits: [
            '💋 Color vibrante y duradero',
            '💧 Textura gel acuosa refrescante',
            '✨ Acabado jugoso y natural',
            '🌈 Amplia gama de tonos',
            '💕 Hidrata mientras colorea'
        ],
        usage: 'Aplica desde el centro de los labios hacia afuera. Para mayor intensidad, aplica una segunda capa.'
    },
    'beauty-joseon-sunscreen': {
        id: 'beauty-joseon-sunscreen',
        name: 'Beauty of Joseon Relief Sun SPF50+ PA++++',
        category: 'Protector Solar • Cuidado Diario',
        price: 18.90,
        image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
        rating: 4.9,
        reviews: 4231,
        description: 'Protector solar orgánico de textura ligera que no deja residuo blanco. Enriquecido con extracto de arroz y ginseng para nutrir la piel mientras la protege de los rayos UV.',
        benefits: [
            '☀️ Protección SPF50+ PA++++',
            '🌾 Extracto de arroz nutritivo',
            '✨ Sin residuo blanco',
            '💧 Textura ligera y no grasa',
            '🌿 Ingredientes naturales coreanos'
        ],
        usage: 'Como último paso de tu rutina de skincare, aplica generosamente en rostro y cuello 15 minutos antes de la exposición solar. Reaplica cada 2 horas.'
    },
    'some-by-mi-toner': {
        id: 'some-by-mi-toner',
        name: 'SOME BY MI AHA BHA PHA 30 Days Miracle Toner',
        category: 'Tónico Exfoliante • Tratamiento',
        price: 21.50,
        image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
        rating: 4.7,
        reviews: 3089,
        description: 'Tónico exfoliante suave con AHA, BHA y PHA que mejora la textura de la piel, minimiza poros y controla el exceso de grasa. Ideal para piel propensa al acné.',
        benefits: [
            '🎯 Triple acción exfoliante (AHA-BHA-PHA)',
            '✨ Mejora textura y tono de piel',
            '🌿 Extracto de árbol de té calmante',
            '💧 Minimiza poros y controla grasa',
            '🔬 Resultados visibles en 30 días'
        ],
        usage: 'Después de la limpieza, aplica con un algodón o con las manos limpias. Usa protector solar durante el día.'
    }
};

// Función para obtener producto por ID
function getProductById(productId) {
    return productsData[productId] || null;
}

// Función para guardar producto seleccionado
function saveSelectedProduct(productId) {
    localStorage.setItem('selectedProduct', productId);
}

// Función para obtener producto seleccionado
function getSelectedProduct() {
    const productId = localStorage.getItem('selectedProduct');
    return getProductById(productId);
}
