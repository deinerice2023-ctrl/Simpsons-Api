import React from 'react';
import { View, Text, Image, ScrollView } from 'react-native';
import { globalStyles } from '../styles/globalStyles';

// 📱 PUNTO CLAVE PARA EXPLICAR:
// CharacterDetailScreen - Pantalla de detalle que muestra toda la información del personaje
// Recibe 'route' como prop para acceder a los parámetros de navegación
const CharacterDetailScreen = ({ route }) => {
    // 🎯 PUNTO CLAVE PARA EXPLICAR:
    // route.params - Contiene los datos pasados desde la pantalla anterior
    // Extraemos 'character' que es el objeto completo del personaje seleccionado
    const { character } = route.params;

    return (
        // 📜 PUNTO CLAVE PARA EXPLICAR:
        // ScrollView - Permite hacer scroll si el contenido es muy largo
        // Es necesario porque la información puede no caber en una pantalla
        <ScrollView style={globalStyles.container}>
            {/* 🖼️ PUNTO CLAVE PARA EXPLICAR:
            Image - Muestra la imagen grande del personaje
            resizeMode="contain" - Mantiene las proporciones de la imagen */}
            <Image
                source={{ uri: character.portrait_path }}
                style={{
                    width: '100%',
                    height: 300,
                    backgroundColor: '#e0e0e0',
                }}
                resizeMode="contain"
            />
            
            {/* 📋 Contenedor de toda la información del personaje */}
            <View style={{ padding: 20 }}>
                {/* 👤 Nombre principal del personaje */}
                <Text style={globalStyles.title}>{character.name}</Text>
                
                {/* 🎂 PUNTO CLAVE PARA EXPLICAR:
                    infoRow - Patrón reutilizable para cada línea de información
                    Flexbox layout: label a la izquierda, value a la derecha */}
                <View style={globalStyles.card}>
                    <View style={styles.infoRow}>
                        <Text style={styles.label}>Edad:</Text>
                        <Text style={styles.value}>{character.age}</Text>
                    </View>
                    
                    <View style={styles.infoRow}>
                        <Text style={styles.label}>Género:</Text>
                        <Text style={styles.value}>{character.gender}</Text>
                    </View>
                    
                    <View style={styles.infoRow}>
                        <Text style={styles.label}>Profesión:</Text>
                        <Text style={styles.value}>{character.occupation}</Text>
                    </View>
                    
                    <View style={styles.infoRow}>
                        <Text style={styles.label}>Fecha de nacimiento:</Text>
                        <Text style={styles.value}>{character.birthday}</Text>
                    </View>
                    
                    <View style={styles.infoRow}>
                        <Text style={styles.label}>Estado:</Text>
                        <Text style={styles.value}>{character.status}</Text>
                    </View>
                </View>
                
                {/* 💬 PUNTO CLAVE PARA EXPLICAR:
                    Renderizado condicional - Solo muestra frases si existen
                    character.quotes && character.quotes.length > 0 */}
                {character.quotes && character.quotes.length > 0 && (
                    <View style={styles.quotesContainer}>
                        <Text style={styles.quotesTitle}>Frases famosas:</Text>
                        {/* 🗨️ Mapeo de frases - .map() para renderizar cada frase */}
                        {character.quotes.map((quote, index) => (
                            <Text key={index} style={styles.quote}>
                                "{quote}"
                            </Text>
                        ))}
                    </View>
                )}
            </View>
        </ScrollView>
    );
};

// 🎨 PUNTO CLAVE PARA EXPLICAR:
// StyleSheet - Mejora el performance y organización de estilos
// Mantenemos algunos estilos específicos de esta pantalla
const styles = {
    // 📊 PUNTO CLAVE PARA EXPLICAR:
    // infoRow - Layout flexible con Flexbox
    // justifyContent: 'space-between' - separa label y value
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        color: globalStyles.colors.textLight,
        flex: 1,
    },
    value: {
        fontSize: 16,
        color: globalStyles.colors.text,
        flex: 2,
        textAlign: 'right',
    },
    // 💎 PUNTO CLAVE PARA EXPLICAR:
    // quotesContainer - Diseño con sombras y bordes redondeados
    // elevation: 2 - Sombra en Android
    quotesContainer: {
        marginTop: 20,
        padding: 15,
        backgroundColor: '#fff',
        borderRadius: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 2,
    },
    quotesTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
        color: globalStyles.colors.text,
    },
    quote: {
        fontSize: 14,
        fontStyle: 'italic',
        marginBottom: 8,
        color: globalStyles.colors.textLight,
        lineHeight: 20,
    },
};

export default CharacterDetailScreen;