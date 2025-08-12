import React from 'react';
import {View, Text, Switch, StyleSheet} from 'react-native';

export default function Config(){
  const [enabled,setEnabled] = React.useState(false);
  return (
    <View style={styles.container}>
      <Text style={{fontSize:18,fontWeight:'bold',marginBottom:12}}>Configuración</Text>
      <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
        <Text>Notificaciones</Text>
        <Switch value={enabled} onValueChange={setEnabled} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({container:{flex:1,padding:12}});
