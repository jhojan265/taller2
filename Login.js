import React, {useState} from 'react';
import {View, Text, TextInput, Button, Alert, StyleSheet} from 'react-native';
import usuarios from '../../assets/usuarios.json';

export default function Login({navigation}){
  const [user,setUser] = useState('');
  const [pass,setPass] = useState('');

  const handleLogin = ()=>{
    const u = usuarios.find(x=>x.username===user);
    if(!u){
      Alert.alert('Error','El usuario no existe.');
      return;
    }
    if(u.password !== pass){
      Alert.alert('Error','Datos de acceso incorrecto.');
      return;
    }
    Alert.alert('Bienvenido', `Hola ${u.nombre}`);
    navigation.replace('Home', { usuario: u });
  }

  return (
    <View style={styles.container}>
      <Text style={styles.h1}>Iniciar Sesión</Text>
      <TextInput placeholder="Usuario" value={user} onChangeText={setUser} style={styles.input} />
      <TextInput placeholder="Contraseña" secureTextEntry value={pass} onChangeText={setPass} style={styles.input} />
      <Button title="Ingresar" onPress={handleLogin} />
      <View style={{height:10}} />
      <Button title="Registrarse" onPress={()=>navigation.navigate('Register')} />
    </View>
  );
}

const styles = StyleSheet.create({container:{flex:1,justifyContent:'center',padding:20},h1:{fontSize:22,marginBottom:12,textAlign:'center'},input:{borderWidth:1,borderColor:'#ccc',padding:10,marginBottom:10,borderRadius:6}});
