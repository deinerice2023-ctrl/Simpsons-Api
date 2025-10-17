const API_URL = 'https://thesimpsonsapi.com/api/characters';

export const getCharacters = async () => {
try {
    console.log('Haciendo fetch a:', API_URL);
    const response = await fetch(API_URL);
    
    if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    console.log('Respuesta de la API:', data);
    return data;
} catch (error) {
    console.error('Error fetching characters:', error);
    //Retornamos array vacio para que la app no se rompa
    return [];
}
};