import React from 'react';
import {View, Text, FlatList, TouchableOpacity, StyleSheet} from 'react-native';

const menuItems = [
  {key:'autor', titulo:'Autor'},
  {key:'lista', titulo:'Lista de elementos'},
  {key:'servicios', titulo:'Lista de servicios'},
  {key:'perfiles', titulo:'Perfiles'},
  {key:'config', titulo:'Configuración'}
];

export default function Home({navigation, route}){
  const usuario = route.params?.usuario;

  return (
    <View style={{flex:1,padding:12}}>
      <Text style={{fontSize:18,fontWeight:'bold'}}>Bienvenido {usuario?.nombre ?? ''}</Text>
      <FlatList
        data={menuItems}
        keyExtractor={i=>i.key}
        renderItem={({item})=> (
          <TouchableOpacity style={styles.row} onPress={()=>{
            if(item.key==='autor') navigation.navigate('Author');
            if(item.key==='lista') navigation.navigate('List');
            if(item.key==='servicios') navigation.navigate('Services');
            if(item.key==='perfiles') navigation.navigate('Profiles');
            if(item.key==='config') navigation.navigate('Config');
          }}>
            <Text>{item.titulo}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({row:{padding:14,backgroundColor:'#fff',marginVertical:6,borderRadius:8,elevation:2}});
