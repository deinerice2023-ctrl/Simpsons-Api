import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { globalStyles } from '../styles/globalStyles';

// 📱 PUNTO CLAVE PARA EXPLICAR:
// CharacterCard - Componente reutilizable para mostrar cada personaje
// Recibe 'character' y 'onPress' como props para ser flexible
const CharacterCard = ({ character, onPress }) => {
    return (
        // 👇 PUNTO CLAVE PARA EXPLICAR:
        // TouchableOpacity - Hace la tarjeta clickeable
        // onPress - Función pasada como prop desde el componente padre
        <TouchableOpacity
            style={globalStyles.card}
            onPress={onPress}
        >
            {/* 🖼️ PUNTO CLAVE PARA EXPLICAR:
                Image - Muestra la imagen del personaje
                Manejo de errores con backgroundColor de respaldo */}
            <Image
                source={{ uri: character.portrait_path }}
                style={{
                    width: 60,
                    height: 60,
                    borderRadius: 30,
                    marginRight: 15,
                    backgroundColor: globalStyles.colors.primary
                }}
                onError={(error) => console.log('Error loading image for:', character.name)}
            />
            
            {/* 📋 Información del personaje */}
            <View style={{ flex: 1 }}>
                <Text style={{
                    fontSize: 18,
                    fontWeight: 'bold',
                    color: globalStyles.colors.text
                }}>
                    {character.name}
                </Text>
                
                <Text style={{
                    fontSize: 14,
                    color: globalStyles.colors.textLight,
                    marginTop: 4
                }}>
                    {character.occupation}
                </Text>
            </View>
            
            {/* ➡️ Indicador de navegación */}
            <Text style={{
                fontSize: 16,
                color: globalStyles.colors.textLight
            }}>
                →
            </Text>
        </TouchableOpacity>
    );
};

// 🎯 PUNTO CLAVE PARA EXPLICAR:
// Export default - Permite importar este componente en otros archivos
export default CharacterCard;