import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CharacterListScreen from './src/screens/CharacterListScreen';
import CharacterDetailScreen from './src/screens/CharacterDetailScreen';
import { globalStyles } from './src/styles/globalStyles';

//Stack Navigator - Crea una navegación tipo "pila" donde las pantallas se apilan unas sobre otras
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    // NavigationContainer - Componente raiz que envuelve toda la navegación
    // Es obligatorio para que funcione React Navigation
    <NavigationContainer>
      {/*Stack.Navigator - Define el contenedor de todas las pantallas
      initialRouteName - Especifica cuál pantalla se muestra primero*/}
      <Stack.Navigator
        initialRouteName="CharacterList"
        screenOptions={{
          headerStyle: {
            backgroundColor: globalStyles.colors.primary, //Header amarillo
          },
          headerTintColor: globalStyles.colors.secondary, //Texto negro
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
          {/* Stack.Screen - Define cada pantalla de la aplicacion
            name - Identificador único para navegar entre pantallas
            component - Componente React que renderiza la pantalla
            options - Configuración específica (título, estilos, etc.) */}
        <Stack.Screen
          name="CharacterList"
          component={CharacterListScreen}
          options={{ title: 'Personajes de Los Simpson' }}
        />
        <Stack.Screen
          name="CharacterDetail"
          component={CharacterDetailScreen}
          options={{ title: 'Detalle del Personaje' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}