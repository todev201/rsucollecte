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
import { getRealmKey, getRealmKey2, updateLocalPassword } from "../utilities/utilities";
import { ActivityIndicator } from "react-native-paper";
import { getSecrets } from "../utilities/secret";
import AXIOS_INSTANCE from "../api/Instance";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function UpdatePasswordScreen() {
  const auth = useAuth();
 // const route = useRoute();
  //const { token, data } = route.params;  //  correspond aux clés envoyées
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const[loadIng,setLoadIng]=useState(false)
  
  const [key, setKey] = useState<any>();
                         
                         
      const getKey=async ()=>{
      // ,encryptionKey: new Uint8Array(key)
      const key = await getRealmKey2(); 
      setKey(key)// ta fonction avec SInfo
    
      }
         
  const isValid =
    password.length >= 10 && confirmPassword.length >= 10 && password === confirmPassword;



const callServer = async()=>{
  let response2:any
  let secrets:any

   secrets = await getSecrets();
   
      setLoadIng(true)


      
    const key: any = await getRealmKey(); 
       const realm = new Realm({ path: "rsucollecte.realm", encryptionKey: new Uint8Array(key) });

       const enq: any = realm.objects("enqueteur")[0];

        console.log("<======================>")


     
       // Copie les données dans un objet JS
       const enqData = enq ? { ...enq.toJSON() } : null;
       realm.close()
       const oldPassword=enqData?.passwordEnqueteur
        const username=enqData?.codeEnqueteur

     console.log( {
          "password": secrets.password,
          "rememberMe": true,
          "username": secrets.username
        })
 
      
      const response = await  AXIOS_INSTANCE.post(AXIOS_INSTANCE.defaults.baseURL+'api/authenticate', JSON.stringify(
        {
          "password": secrets.password,
          "rememberMe": true,
          "username": secrets.username
        })).catch((error)=>{
          if(error.response){
           
            const splitError = error.response.data.detail.split("#");
            if (splitError[0] === "SIG") {
                Alert.alert("Problème de connexion", splitError[1]);
            } else {
                Alert.alert("Echec", "Echec de connexion au serveur");
            }  
          }
          else{
            Alert.alert('Erreur inattendue','Reessayez plus tard')
  
          }        
         // console.log("error===>",error.response.data.detail)
     setLoadIng(false)
    });
    //console.log("response",response)
    if(response){
    if(response.status==200){
       let token =response.data.id_token

       console.log("response authenticate======> ",response)
     
       AXIOS_INSTANCE.defaults.headers.common.Authorization = "Bearer "+token; 
       response2 =  await AXIOS_INSTANCE.post(AXIOS_INSTANCE.defaults.baseURL+'services/ciblagegeo/api/enqueteurs-change-passwd', JSON.stringify(
       { login:username,
         oldPassword:oldPassword,
         newPassword:password
       
    })).catch((error)=>{
     setLoadIng(false)
     if(error.response){
       //console.log(error.response.data)
      console.log("erreurrrrrr======>",error.response)


      const splitError = error.response.data.detail.split("#");
      if (splitError[0] == "SIG") {
          Alert.alert("Problème de connexion", splitError[1]);
      } else {
          Alert.alert("Echec", "Echec de connexion au serveur");
      }
    }
    else{
      Alert.alert('Erreur inattendue','Reessayez plus tard')

    }    });
    }else{
     setLoadIng(false)
     
    }

    if(response2){
       console.log("Response 2 data",response2)
          updatePassword(password)
    /*  if(response2.status==200){
              updatePassword(password)




       }
       else{
        setLoadIng(false)
       //  Alert.alert("Identifiants non valides")
       }*/
    } else{
      setLoadIng(false)
      // Alert.alert("Echec de connexion au serveur")
     }
  }
    else{
      setLoadIng(false)
      //Alert.alert("Echec de connexion au serveur")
    }
   
   
  

}

 const updatePassword = (password:any) => {
   //Implement ici l'appel de l'endpoint de update password
       updateLocalPassword(password)
    Alert.alert("Succes","Mot de passe mis à jour avec succès")
     //navigation.navigate('Règles et conditions')
     auth?.logout()
    // navigation.navigate('Connection')

          
 
};
  const handleUpdate = () => {
    if (isValid) {
       // console.log("Data dans route==> ",data)
       // console.log("Token dans route==> ",token)

      console.log("Mot de passe mis à jour :", password);
      updatePassword(password)
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mise à jour du mot de passe</Text>

      {/* Champ nouveau mot de passe */}
      {(password.length<10 || confirmPassword.length<10)?(<Text style={{color:"#b22222",fontSize:18,marginBottom:10}}>Au moins 10 caractères </Text>):(null) }
      {(password.length>=10 && confirmPassword.length>=10 && password!=confirmPassword)?(<Text style={{color:"#b22222",fontSize:18,marginBottom:10}}>Les mots de passe sont différents </Text>):(null) }


      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholderTextColor={"black"}
          placeholder="Nouveau mot de passe"
          secureTextEntry={!showPassword}
          value={password}
          onChangeText={setPassword}
        />
        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
          <AntDesign name={showPassword ? "eye" : "eyeo"} size={22} color="#333" />
        </TouchableOpacity>
      </View>

      {/* Champ confirmation */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Confirmer le mot de passe"
          secureTextEntry={!showConfirm}
        placeholderTextColor={"black"}

          value={confirmPassword}
          onChangeText={setConfirmPassword}
        />
        <TouchableOpacity onPress={() => setShowConfirm(!showConfirm)}>
          <AntDesign name={showConfirm ? "eye" : "eyeo"} size={22} color="#333" />
        </TouchableOpacity>
      </View>

      {/* Bouton valider */}
      {loadIng ? (<ActivityIndicator color="red" size={50}/>):(null)}
      <TouchableOpacity
        style={[styles.button, { backgroundColor: isValid ? "#4169e1" : "#b22222" }]}
        disabled={!isValid}
        onPress={callServer}
      >
        <Text style={styles.buttonText}>
          {isValid ? "Mettre à jour" : "Corrigez les champs"}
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
