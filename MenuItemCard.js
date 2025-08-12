import React from 'react';
import { TouchableOpacity, View, Text, Image, StyleSheet } from 'react-native';

export default function MenuItemCard({item, onPress}){
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={{uri: item.urlImagen}} style={styles.img} />
      <View style={{flex:1}}>
        <Text style={styles.title}>{item.titulo}</Text>
        <Text numberOfLines={2}>{item.descripcion}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card:{flexDirection:'row',padding:10,margin:8,backgroundColor:'#fff',borderRadius:8,elevation:2},
  img:{width:60,height:60,borderRadius:6,marginRight:10},
  title:{fontWeight:'bold',marginBottom:4}
});
