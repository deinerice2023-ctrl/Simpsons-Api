import React, { useState, useEffect } from 'react';
import { View, Text, FlatList } from 'react-native';
import { globalStyles } from '../styles/globalStyles';
import CharacterCard from '../components/CharacterCard';

// 📱 PUNTO CLAVE PARA EXPLICAR:
// CharacterListScreen - Pantalla principal que muestra la lista de personajes
// Recibe 'navigation' como prop para poder navegar a otras pantallas
const CharacterListScreen = ({ navigation }) => {
    // 🎯 PUNTO CLAVE PARA EXPLICAR:
    // useState - Hook de React para manejar estado local
    // 'characters' almacena la lista, 'setCharacters' actualiza la lista
    const [characters, setCharacters] = useState([]);

    // 💾 PUNTO CLAVE PARA EXPLICAR:
    // Datos mock (de prueba) - En una app real vendrían de una API
    // Cada personaje tiene: id, nombre, imagen, edad, género, etc.
    const testCharacters = [
        {
            id: 1,
            name: 'Homero Simpson',
            portrait_path: 'https://cdn.glitch.com/3c3ffadc-3406-4440-bb95-d40ec8fcde72%2FHomerSimpson.png',
            age: '39',
            gender: 'Masculino',
            occupation: 'Inspector de Seguridad Nuclear',
            birthday: '12 de mayo',
            status: 'Vivo',
            quotes: ['¡D\'oh!', 'Mmm... cerveza']
        },
        {
            id: 2,
            name: 'Marge Simpson',
            portrait_path: 'https://cdn.glitch.com/3c3ffadc-3406-4440-bb95-d40ec8fcde72%2FMargeSimpson.png',
            age: '38',
            gender: 'Femenino',
            occupation: 'Ama de Casa',
            birthday: '19 de octubre',
            status: 'Vivo',
            quotes: ['Hmmmmmm', 'Oh, Homero...']
        },
        {
            id: 3,
            name: 'Bart Simpson',
            portrait_path: 'https://cdn.glitch.com/3c3ffadc-3406-4440-bb95-d40ec8fcde72%2FBartSimpson.png',
            age: '10',
            gender: 'Masculino',
            occupation: 'Estudiante',
            birthday: '23 de febrero',
            status: 'Vivo',
            quotes: ['¡Ay, caramba!', 'No tengo miedo']
        },
        {
            id: 4,
            name: 'Lisa Simpson',
            portrait_path: 'https://cdn.glitch.com/3c3ffadc-3406-4440-bb95-d40ec8fcde72%2FLisaSimpson.png',
            age: '8',
            gender: 'Femenino',
            occupation: 'Estudiante',
            birthday: '9 de mayo',
            status: 'Vivo',
            quotes: ['Si alguien quiere verme, estaré en mi habitación']
        },
        {
            id: 5,
            name: 'Maggie Simpson',
            portrait_path: 'https://upload.wikimedia.org/wikipedia/en/9/9d/Maggie_Simpson.png',
            age: '1',
            gender: 'Femenino',
            occupation: 'Bebé',
            birthday: '17 de enero',
            status: 'Vivo',
            quotes: ['(Chupete)']
        }
    ];

    // ⚡ PUNTO CLAVE PARA EXPLICAR:
    // useEffect - Hook que ejecuta código cuando el componente se monta
    // El array vacío [] significa que solo se ejecuta una vez al inicio
    useEffect(() => {
        setCharacters(testCharacters); // Carga los datos de prueba al estado
    }, []);

    // 🎨 PUNTO CLAVE PARA EXPLICAR:
    // renderCharacterItem - AHORA más simple usando CharacterCard reutilizable
    const renderCharacterItem = ({ item }) => (
        // 👇 PUNTO CLAVE PARA EXPLICAR:
        // CharacterCard - Componente reutilizable que encapsula la UI de cada personaje
        // character - Objeto completo del personaje
        // onPress - Función de navegación pasada como prop
        <CharacterCard
            character={item}
            onPress={() => navigation.navigate('CharacterDetail', { character: item })}
        />
    );

    // 🖥️ PUNTO CLAVE PARA EXPLICAR:
    // Return - Lo que se renderiza en pantalla
    return (
        <View style={globalStyles.container}>
            {/* 📊 Header informativo con estilos globales */}
            <Text style={{
                padding: 15,
                fontSize: 16,
                color: globalStyles.colors.textLight,
                textAlign: 'center'
            }}>
                Mostrando {characters.length} Personajes
            </Text>
            
            {/* 📜 PUNTO CLAVE PARA EXPLICAR:
                FlatList - Componente eficiente para listas largas
                data - Array de datos a mostrar
                renderItem - Función que renderiza cada elemento usando CharacterCard
                keyExtractor - Identificador único para cada item */}
            <FlatList
                data={characters}
                renderItem={renderCharacterItem}
                keyExtractor={(item) => item.id.toString()}
            />
        </View>
    );
};

export default CharacterListScreen;