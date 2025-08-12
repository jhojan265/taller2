import React, {useState} from 'react';
import {View, TextInput, Button, Alert, StyleSheet} from 'react-native';
import usuarios from '../../assets/usuarios.json';

export default function Register({navigation}){
  const [username,setUsername] = useState('');
  const [password,setPassword] = useState('');
  const [nombre,setNombre] = useState('');

  const handleRegister = ()=>{
    const exists = usuarios.find(u=>u.username===username);
    if(exists){
      Alert.alert('Advertencia','El usuario ya existe.');
      return;
    }
    Alert.alert('Éxito','Usuario creado con éxito.');
    navigation.goBack();
  }

  return (
    <View style={styles.container}>
      <TextInput placeholder="Usuario" value={username} onChangeText={setUsername} style={styles.input} />
      <TextInput placeholder="Contraseña" secureTextEntry value={password} onChangeText={setPassword} style={styles.input} />
      <TextInput placeholder="Nombre" value={nombre} onChangeText={setNombre} style={styles.input} />
      <Button title="Registrarse" onPress={handleRegister} />
    </View>
  );
}

const styles = StyleSheet.create({container:{flex:1,padding:12},input:{borderWidth:1,borderColor:'#ddd',padding:8,borderRadius:6,marginBottom:8}});
