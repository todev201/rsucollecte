import React, { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, TextInput, FlatList, Button, SafeAreaView, PermissionsAndroid } from 'react-native';
//import ImagePicker from 'react-native-image-picker';
import { launchCamera } from 'react-native-image-picker';
import { Avatar } from 'react-native-paper';
import { fonts } from '../fonts';
import useAuth from '../utilities/hook/useAuth';


const SectionTree = () => {
    const auth=useAuth()
const [formData, setFormData] = useState()
const [save, setSave] = useState(false)
const [saved, setSaved] = useState(false)
const [deleted, setDeleted] = useState(false)

const [binaryData, setBinaryData] = useState('');
  const [headOfHousehold, setHeadOfHousehold] = useState({
    name:'test',
    photo: ''
  });

  useEffect(() => {
  getImage();
  }, [saved]);



  const requestCameraPermission = async () => {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.CAMERA,
        {
          title: "App Camera Permission",
          message:"App needs access to your camera ",
          buttonNeutral: "Ask Me Later",
          buttonNegative: "Cancel",
          buttonPositive: "OK"
        }
      );
      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        console.log("Camera permission given");
        selectImage()
      } else {
        console.log("Camera permission denied");
      }
    } catch (err) {
      console.warn(err);
    }
  };

  ///////////////////////////////////Prises de la photo////////////////////////////////////////////////////////////
  const selectImage = () => {
   // setSave(true)

//////////////////////////////Déclaration des options pour la camera///////////////////////////////////////////
    const options = {
        noData: true,
        mediaType: 'photo',
        quality: 1,
        includeBase64: true,
    };
 ///////////////////////////////////Manipulation de la camera et formatage de la photo//////////////////////////////////
   /* launchCamera(options, response => {
      if (response.didCancel) {
        console.log('User cancelled image picker');
      } else if (response.error) {
        console.log('ImagePicker Error: ', response.error);
      } else {
        setSaved(true)
   
        setBinaryData(response?.assets[0]?.base64)
        auth?.photoEdit(response?.assets[0]?.base64)
        setImage(response?.assets[0]?.base64)
     
      }
    });*/


    launchCamera(
      {
      
        mediaType: 'photo',
        quality: 1,
        includeBase64: true,
        maxWidth: 3000, // Adjust this to the desired max width
        maxHeight: 3000, // Adjust this to the desired max height
        cameraType: 'back'
      },
      (response) => {
        if (!response.didCancel && !response.error) {
          setSaved(true)
          console.log(response)
         const base64Data = response.assets[0]?.base64;
          //
          setBinaryData(base64Data)
        auth?.photoEdit(base64Data)
         setImage(base64Data)
          
        } else {
          console.log('Camera action canceled or error occurred:', response.error);
        }
      }
    );
  };
  const saveToDatabase = async () => {
     auth?.photoEdit(binaryData)
    
  };

  const getImage = async () => {
    let realm = new Realm({path: 'rsucollecte.realm'})
    let section3_2:any= realm.objects("section3_2").filtered(`numeroMenage=='${auth?.menageCourant.code}'`).filtered(`numeroOrdre=='${auth?.numeroOdreCourant}'`)
    if (section3_2.length>0) {
      setBinaryData(section3_2[0].photo)
      auth?.photoEdit(section3_2[0].photo)
     //console.log("Photooooo",section3_2[0].photo)
      setSaved(true)
    }
    realm.close()
  };

  const setImage = async (data) => {
    let realm = new Realm({path: 'rsucollecte.realm'})
    let section3_2:any= realm.objects("section3_2").filtered(`numeroMenage=='${auth?.menageCourant.code}'`).filtered(`numeroOrdre=='${auth?.numeroOdreCourant}'`)
    if (section3_2.length>0 && section3_2[0].photo?.length>0) {
     
      realm.write(() => {
        section3_2[0].photo=data
       
        
        
       
      }
  
        
   
   )
   auth?.photoEdit(data)
    }else{
      auth?.photoEdit(data)
    }
    realm.close()
  };



  return (

    <SafeAreaView style={{ flex: 1 }}>
          {saved? ( <View style={styles.container}>
            <Image  style={styles.image2}
             source={{uri: `data:image/jpeg;base64,${binaryData}` }}/>
                    
                     {/*<Avatar.Image
                    
                   source={{uri: `data:image/jpeg;base64,${binaryData}` }}
          />*/}
                </View>):(null)}
     
    <View style={styles.container}>
  
      {/* <Image
        source={{
          uri: 'data:image/jpeg;base64,' + filePath.data,
        }}
        style={styles.imageStyle}
      /> */}
     
     
      <TouchableOpacity
        activeOpacity={0.5}
        style={styles.buttonStyle}
        onPress={
          requestCameraPermission
            }>
        <Text style={styles.textStyle}>
         Prendre la photo
        </Text>
      </TouchableOpacity>
      { save? ( <TouchableOpacity 
      style={styles.buttonStyle}
      onPress={()=>{
        getImage()
          setSave(false)
          setDeleted(true)
          saveToDatabase()}}>
          <Text style={styles.textStyle}>Enrégistrer la photo</Text>
          </TouchableOpacity>):(null)

      }
       { deleted? ( <TouchableOpacity 
      style={styles.buttonStyle}
      onPress={()=>{
          setDeleted(false)
          setSaved(false)}}>
          <Text style={styles.textStyle}>Supprimer</Text>
          </TouchableOpacity>):(null)

      }
     
    

      
    </View>
  </SafeAreaView>

       

)

};

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
const styles = StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection:'row',
      width:'90%'
    },
    selectImageButton: {
      backgroundColor: 'blue',
      padding: 10,
      borderRadius: 5,
    },
    selectImageButtonText: {
      color: 'white',
      fontSize: 16,
    },
    image2:{
  
        resizeMode : 'contain',
        width: 200,
         height: 200,
        
         overflow: "hidden",
         borderWidth: 3,
         borderColor: "#4169e1",
         marginBottom:50,
         marginTop:50,
        
         
     },
    image: {
      width: 200,
      height: 200,
      marginTop: 20,
    },
    imageLabel: {
      fontSize: 18,
      marginTop: 20,
    },
    saveButton: {
      backgroundColor: 'green',
      padding: 10,
      borderRadius: 5,
      marginTop: 20,
    },
    saveButtonText: {
      color: 'white',
      fontSize: 16,
    },
    titleText: {
        fontSize: 22,
        fontWeight: 'bold',
        textAlign: 'center',
        paddingVertical: 20,
      },
      textStyle: {
        padding: 10,
        color: 'white',
        textAlign: 'center',
        fontFamily:fonts.Bold,
        fontSize:20
      },
      buttonStyle: {
       
        backgroundColor:'#87cefa',
      borderWidth:1,
    borderRadius:5,
    height:50,
    
    width:'50%',
    marginTop:12,
    
    
      },
      imageStyle: {
        width: 200,
        height: 200,
        margin: 5,
      },
  });
  

  export default SectionTree;




  {/**

 <View >
        <Text>Nom:</Text>
            <TextInput 
                value={headOfHousehold.name}
                onChangeText={(text)=>setHeadOfHousehold({ ...headOfHousehold, name:text})} />
      <TouchableOpacity  onPress={selectImage}>
        <Text >Prendre la Photo du chef de menage</Text>
      </TouchableOpacity>

                  <Button title='enregistrer'onPress={()=>saveToDatabase()} />
      
      <Text> Details</Text>
        <FlatList
            data={formData}
            renderItem={({ item }) => (
                <View style={styles.container}>
                    <Text >Nom: {item.name}</Text>
                    <Avatar.Image
                    source={{uri: `data:image/jpeg;base64,${item.photo}` }}
                    />
                </View>
            )}
            keyExtractor={item => item.id} />
      </View>
*/}