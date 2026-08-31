import React, { useEffect } from 'react';

import { StatusBar, StyleSheet, Text, View, TouchableOpacity } from 'react-native';

import { MultiSelect } from 'react-native-element-dropdown';
import useAuth from '../utilities/hook/useAuth';

import AntDesign from 'react-native-vector-icons/AntDesign';


const DATA = [
  
  

    { label: 'Moteur(manchot, lépreux, etc.)', value: '2#Moteur(manchot, lépreux, etc.)' },

    { label: 'Visuel', value: '3#Visuel' },

    { label: 'Auditif', value: '4#Auditif' },

    { label: 'Mental', value: '5#Mental' },

    { label: 'Albinos', value: '6#Albinos' },

    { label: 'Autres', value: '7#Autres' }

   
];


const SelectionMultiple = () => {

    const auth = useAuth();
    const [selected, setSelected] = React.useState([]);

   
    const renderDataItem = (item:any) => {
      
      

        return (

            <View style={styles.item}>

                <Text style={styles.selectedTextStyle}>{item.label}</Text>

                <AntDesign style={styles.icon} color="black" name="Safety" size={20} />

            </View>

        );

    };


    return (

        <View style={styles.container}>

            <MultiSelect

                style={styles.dropdown}

                placeholderStyle={styles.placeholderStyle}

                selectedTextStyle={styles.selectedTextStyle}

                inputSearchStyle={styles.inputSearchStyle}

                iconStyle={styles.iconStyle}

                data={DATA}
               

                labelField="label"

                valueField="value"

                placeholder="Handicap majeur/principal"

                value={selected}

                search

                searchPlaceholder="Rechercher..."

                onChange={item => {
                    auth?.handicapEdit(item)
                    

                    setSelected(item);
                    
                    

                }}

                
                renderLeftIcon={() => (

                    <AntDesign

                        style={styles.icon}

                        color="black"

                        name="Safety"

                        size={20}

                    />

                )}

                renderItem={renderDataItem}

                renderSelectedItem={(item, unSelect) => (

                    <TouchableOpacity onPress={() => unSelect && unSelect(item)}>

                        <View style={styles.selectedStyle}>

                            <Text style={styles.textSelectedStyle}>{item.label}</Text>

                            <AntDesign color="red" name="delete" size={17} />

                        </View>

                    </TouchableOpacity>

                )}
              

            />

            <StatusBar />

        </View>

    );

}



const styles = StyleSheet.create({

    container: {

        backgroundColor: '#4169e1',

        paddingTop: 10,
        paddingBottom:10,

        flex:1

    },

    dropdown: {
       

        height: 45,

        backgroundColor: '#4169e1',

        borderRadius: 12,

        padding: 12,
        width:'90%',
        borderColor:'white',
        borderWidth:1,

        shadowColor: 'black',

        shadowOffset: {

            width: 0,

            height: 1,

        },

        shadowOpacity: 0.2,

        shadowRadius: 1.41,


        elevation: 2,

    },

    placeholderStyle: {

        fontSize: 16,

    },

    selectedTextStyle: {

        fontSize: 14,
        color:'black'

    },

    iconStyle: {

        width: 20,

        height: 20,
        

    },

    inputSearchStyle: {

        height: 40,

        fontSize: 16,

    },

    icon: {

        marginRight: 5,
        color:'black'

    },

    item: {

        padding: 17,

        flexDirection: 'row',

        justifyContent: 'space-between',

        alignItems: 'center',
        color:'black'

    },

    selectedStyle: {
        color:'black',

        flexDirection: 'row',

        justifyContent: 'center',

        alignItems: 'center',

        borderRadius: 14,

        backgroundColor: 'black',

        shadowColor: 'black',

        marginTop: 8,

        marginRight: 12,

        paddingHorizontal: 12,

        paddingVertical: 8,

        shadowOffset: {

            width: 0,

            height: 1,

        },

        shadowOpacity: 0.2,

        shadowRadius: 1.41,


        elevation: 2,

    },

    textSelectedStyle: {

        marginRight: 5,

        fontSize: 16,
       

    },

});


export default SelectionMultiple;
