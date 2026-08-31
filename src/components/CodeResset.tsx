import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import AntDesign from "react-native-vector-icons/AntDesign";
import useAuth from "../utilities/hook/useAuth";
import { useRoute } from "@react-navigation/native";
import { updateLocalPassword } from "../utilities/utilities";

export default function CodeRessetScreen({navigation}) {
  const auth = useAuth();
 // const route = useRoute();
  //const { token, data } = route.params;  //  correspond aux clés envoyées
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const isValid =
    password.length == 6 ;

 const valideCode = (password:any) => {

   //Implement ici l'appel de l'endpoint de validation du code
    if(password=="123456"){
         const user= {
         username:"test",
         password:'test',
          token:"fggfg"
        };
        auth?.login(user)
       // navigation.navigate('Mise à jour du mot de passe')
    }
    else{
            Alert.alert("Erreur","Code invalide")


    }

          
 
};
  const handleUpdate = () => {
    if (isValid) {
       // console.log("Data dans route==> ",data)
       // console.log("Token dans route==> ",token)

      valideCode(password)
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Entrer le code reçu par sms</Text>

      {/* Champ nouveau mot de passe */}
      {(password.length<6)?(<Text style={{color:"#b22222",fontSize:18,marginBottom:10}}>6 chiffres </Text>):(null) }


      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          maxLength={6}
          placeholderTextColor={"black"}
          placeholder="code"
          secureTextEntry={!showPassword}
          value={password}
          onChangeText={setPassword}
        />
     
      </View>

     
      

      {/* Bouton valider */}
      <TouchableOpacity
        style={[styles.button, { backgroundColor: isValid ? "#4169e1" : "#b22222" }]}
        disabled={!isValid}
        onPress={handleUpdate}
      >
        <Text style={styles.buttonText}>
          {isValid ? "Valider" : "Valider"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f8f9fa",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 30,
    color: "#333",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    paddingHorizontal: 10,
    marginBottom: 20,
    width: "100%",
    backgroundColor: "#fff",
  },
  input: {
    flex: 1,
    height: 50,
    fontSize: 16,
    color: "#333",
  },
  button: {
    width: "100%",
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
