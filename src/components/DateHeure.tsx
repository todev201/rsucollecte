//import liraries
import React, { Component, useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Button,
  TextInput,
  TouchableOpacity,
  Alert,
} from "react-native";
import { fonts } from "../fonts";
import SectionIntro from "./ui/SectionIntro";
// create a component
import { SelectList } from "react-native-dropdown-select-list";

import useAuth from "../utilities/hook/useAuth";
import AntDesign from "react-native-vector-icons/AntDesign";
import { getRealmKey2, HOUSEHOLD_SOURCES } from "../utilities/utilities";
import ReactNativeOCR from "./ReactOCR";
import QRCodeScanner from "react-native-qrcode-scanner";
import { RNCamera } from "react-native-camera";
import { useInactivity } from "../../Session";

const dataParente = [
  { key: "1#Chef de ménage", value: "Chef de ménage" },
  { key: "2#Conjoint(e)", value: "Conjoint(e)" },
  { key: "3#Fils/Fille", value: "Fils/Fille" },
  { key: "4#Petit fils/Petite fille", value: "Petit fils/Petite fille" },
  { key: "5#Père/mère", value: "Père/mère" },
  { key: "6#Frère/soeur", value: "Frère/soeur" },
  { key: "7#Autre parent", value: "Autre parent" },
  {
    key: "8#Aide ménagère/personnel de maison",
    value: "Domestique/personnel de maison",
  },
  { key: "9#Sans lien de parenté", value: "Sans lien de parenté" },
];

const DateHeure = ({ navigation }) => {
      const resetTimer = useInactivity();

  const auth = useAuth();
  const isLocalHousehold = auth?.menageCourant?.source === HOUSEHOLD_SOURCES.LOCAL;
  const householdCode = String(auth?.menageCourant?.code || '').trim();
  const localHouseholdId = String(auth?.menageCourant?.localHouseholdId || '').trim();
  const hasValidCurrentHousehold =
    householdCode.length > 0 &&
    (!isLocalHousehold || localHouseholdId.length > 0);
  const [date, setDate] = useState(new Date());
  const [open, setOpen] = useState(false);
  const [heure, setHeure] = useState("");
  const [dateString, setDateString] = useState("");
  const [qrcode, setQrcode] = useState("");

  const [qrcodeScan, setQrcodeScan] = useState(false);

  const [nomPrenomRepondant, setNomPrenomRepondant] = useState("");
  const [lienRepondantAvecLeCm, setLienRepondantAvecLeCm] = useState("");

  const [defaultParente, setDefaultParente] = useState({ key: "", value: "" });

  const [nomToucher, setNomT] = useState(false);

  const getPhoneDateTime = () => {
    const now = new Date();
    return {
      date: `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`,
      heure: `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`,
    };
  };

const handleScan = async (event: any) => {
  console.log("Lancement");

  const scanTimeout = setTimeout(() => {
    Alert.alert(
      "Échec du scannage",
      "Le scannage a pris trop de temps. Voulez-vous réessayer ?",
      [
        {
          text: "Annuler",
          onPress: () => console.log("Annulation du scannage"),
          style: "cancel",
        },
        {
          text: "Réessayer",
          onPress: () => handleScan(event),
        },
      ]
    );
  }, 15000);

  try {
    const scannedData = JSON.parse(event.data);
    console.log("QR Code data", scannedData);

    const rsuCode = scannedData?.rsuCode;

    if (rsuCode && typeof rsuCode === "string" && rsuCode.trim() !== "") {
      clearTimeout(scanTimeout);
      setQrcode(rsuCode); // On stocke uniquement la valeur de rsuCode
      setQrcodeScan(false);
    } else {
      throw new Error("Champ rsuCode manquant ou invalide");
    }
  } catch (error) {
    clearTimeout(scanTimeout);
    Alert.alert(
      "Échec de scannage",
      "Données invalides. Veuillez réessayer."
    );
  }
};

  const getData = async () => {
    const key = await getRealmKey2();
    let realm = new Realm({
      path: "rsucollecte.realm",
      encryptionKey: new Uint8Array(key),
    });
    let exist = realm
      .objects("date_debut")
      .filtered("numeroMenage == $0", auth?.menageCourant.code);
    if (exist.length > 0) {
      setDateString(exist[0].date);
      setHeure(exist[0].heure);
      setQrcode(exist[0].qrcode)
      setNomPrenomRepondant(exist[0].nomPrenomRepondant);
      let lien = dataParente.filter(function (el) {
        return el.key == exist[0].lienRepondantAvecLeCm;
      });
      setDefaultParente(lien[0]);
    } else {
      const phoneDateTime = getPhoneDateTime();
      setDateString(phoneDateTime.date);
      setHeure(phoneDateTime.heure);
    }
    console.log("");
    realm.close();
  };

  useEffect(() => {
    if (!hasValidCurrentHousehold) {
      Alert.alert(
        "Ménage requis",
        "Sélectionnez ou créez un ménage avant de commencer la collecte.",
      );
      navigation.replace("Accueil");
      return;
    }
    getData();

    navigation.setOptions({
      headerRight: () => (
        <View style={{ flexDirection: "row" }}>
          {auth?.edition == "Oui" ? (
            <View style={{ marginRight: 30 }}>
              <AntDesign
                onPress={() => {
                  navigation.navigate("Recapitulatif des données saisies");
                }}
                style={{}}
                color="green"
                name="caretright"
                size={30}
              />
            </View>
          ) : null}
          <Button
            onPress={() => {
              auth?.logout();
            }}
            title="DECONNEXION"
            color="red"
          />
        </View>
      ),
    });
  }, [date, hasValidCurrentHousehold]);

  return (
    <ScrollView>
      <View style={styles.container}>
        <SectionIntro title="Début de la collecte" subtitle="Renseignez le répondant et associez le QR code du ménage." icon="clockcircleo" eyebrow="Ouverture du questionnaire" />
        <Text
          style={{
            fontFamily: fonts.Bold,
            fontSize: 20,
            color: "black",
            width: "80%",
          }}
        >
          <Text
            style={{ color: "black", fontFamily: fonts.Bold, fontSize: 20 }}
          >
            S2Q8_1.{" "}
          </Text>{" "}
          Date de début d'enrégistrement
        </Text>

        <TextInput
          value={dateString}
          onChangeText={(value) => {
            setDateString(value);
          }}
          placeholder="Date enrégistrement"
          editable={false}
          placeholderTextColor={"black"}
          style={[styles.tInput]}
        />

        <Text
          style={{
            fontFamily: fonts.Bold,
            fontSize: 20,
            color: "black",
            width: "80%",
          }}
        >
          <Text
            style={{ color: "black", fontFamily: fonts.Bold, fontSize: 20 }}
          >
            S2Q8_2.{" "}
          </Text>{" "}
          Heure de début d'enrégistrement
        </Text>

        <TextInput
          editable={false}
          value={heure}
          placeholder="Heure de debut d'enrégistrement"
          onChangeText={(value) => {
            setHeure(value);
          }}
          placeholderTextColor={"black"}
          style={styles.tInput}
        />

        <Text
          style={
            nomPrenomRepondant?.length == 0
              ? [
                  styles.tText2,
                  {
                    color: "red",
                    fontFamily: fonts.Bold,
                    fontSize: 19,
                    marginTop: 20,
                  },
                ]
              : styles.tText2
          }
        >
          <Text style={{ color: "black", fontFamily: fonts.Bold }}>S2Q9 </Text>
          Nom et prénom du repondant aux questions *
        </Text>
        {nomToucher && nomPrenomRepondant?.length < 4 ? (
          <Text style={{ color: "#dc143c" }}>Au moins 4 caractères</Text>
        ) : null}

        <TextInput
          placeholder="Nom prénom"
          placeholderTextColor={"black"}
          style={[styles.tInput2]}
          value={nomPrenomRepondant}
          autoCapitalize="characters"
          keyboardType="ascii-capable"
          onFocus={() => {
            setNomT(true);
          }}
          onChangeText={(value) => {
            resetTimer()
            setNomPrenomRepondant(value.replace(/[0-9]/g, ""));
          }}
        />

        <View style={{ paddingTop: 5, marginBottom: 20, width: "80%" }}>
          <Text
            style={
              lienRepondantAvecLeCm.length == 0
                ? [styles.tText2, { color: "red" }]
                : styles.tText2
            }
          >
            <Text
              style={{ color: "black", fontFamily: fonts.Bold, fontSize: 20 }}
            >
              S3Q13.{" "}
            </Text>
            Quel est le lien de parenté de{" "}
            <Text style={{ color: "black", fontFamily: fonts.Black }}>
              {nomPrenomRepondant}
            </Text>{" "}
            avec le chef de ménage ?*
          </Text>
          <SelectList
            save={"key"}
            maxHeight={340}
            inputStyles={styles.selectT}
            boxStyles={{
              borderColor: "#0000ff",
              borderWidth: 2,
              width: "100%",
            }}
            dropdownTextStyles={styles.drop}
            setSelected={(value: any) => {
              setLienRepondantAvecLeCm(value);
            }}
            defaultOption={defaultParente}
            placeholder={"Selectionner le lien"}
            data={dataParente}
          />
        </View>

        {qrcode ? (
          <Text
            style={{
              textAlign: "center",
              margin: 50,
              color: "black",
              fontSize: 30,
            }}
          >
            Code: <Text style={{ color: "#0000ff" }}>{qrcode}</Text>
          </Text>
        ) : null}

        {qrcodeScan ? (
          <View style={styles.container2}>
            {/* Bouton Annuler */}
            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={() => setQrcodeScan(false)}
            >
              <Text style={styles.cancelText}>ANNULER</Text>
            </TouchableOpacity>

            <QRCodeScanner
              onRead={handleScan}
              reactivate
              flashMode={RNCamera.Constants.FlashMode.off}
              cameraStyle={StyleSheet.absoluteFillObject}
              showMarker={false}
            />

            {/* OVERLAY */}
            <View style={styles.overlay}>
              <View style={styles.row}>
                <View style={styles.overlayBlock} />
                <View style={styles.scanArea} />
                <View style={styles.overlayBlock} />
              </View>
            </View>
          </View>
        ) : null}

        {!qrcode ? (
          <View style={{ paddingTop: 5, marginBottom: 20, width: "80%" }}>
            <TouchableOpacity
              style={[styles.btn, styles.btnPrimary]}
              onPress={() => {
                setQrcodeScan(true);
              }}
            >
              <Text style={[styles.btnText, styles.btnPrimaryText]}>
                SCANNER LE QRCODE
              </Text>
            </TouchableOpacity>
          </View>
        ) : null}

        <View style={{ paddingTop: 5, marginBottom: 20, width: "80%" }}>
          <TouchableOpacity
            style={
              lienRepondantAvecLeCm.length == 0 ||
              nomPrenomRepondant.length == 0 ||
              qrcode.length == 0
                ? {
                    backgroundColor: "#b22222",
                    borderWidth: 1,
                    borderRadius: 5,

                    padding: 10,
                    marginBottom: 10,
                  }
                : {
                    backgroundColor: "gray",
                    borderWidth: 1,
                    borderRadius: 5,

                    padding: 10,
                    marginBottom: 10,
                  }
            }
            disabled={
              lienRepondantAvecLeCm.length == 0 ||
              nomPrenomRepondant.length == 0 ||
              qrcode.length == 0
            }
            onPress={
              async () => {
                let realm: Realm | null = null;

                try {
                  const key: any = await getRealmKey2();

                  realm = new Realm({
                    path: "rsucollecte.realm",
                    encryptionKey: new Uint8Array(key),
                  });

                  const exist: any = realm
                    .objects("date_debut")
                    .filtered("numeroMenage == $0", auth?.menageCourant.code);
                  const qrAlreadyUsed: any = realm
                    .objects("date_debut")
                    .filtered("qrcode == $0", qrcode);

                  if (
                    qrAlreadyUsed.length > 0 &&
                    qrAlreadyUsed[0].numeroMenage !== auth?.menageCourant.code
                  ) {
                    Alert.alert("Echec", "Ce QrCode a déjà été utilisé");
                    return;
                  }

                  // CAS 1 : ménage déjà existant
                  if (exist.length > 0) {
                    realm.write(() => {
                      exist[0].date = dateString;
                      exist[0].heure = heure;
                      exist[0].qrcode = qrcode.toString();
                      exist[0].nomPrenomRepondant = nomPrenomRepondant;
                      exist[0].lienRepondantAvecLeCm = lienRepondantAvecLeCm;
                    });
                  } else {
                    realm.write(() => {
                      realm!.create("date_debut", {
                        numeroMenage: auth?.menageCourant.code,
                        heure: heure,
                        qrcode: qrcode.toString(),
                        date: dateString,
                        nomPrenomRepondant: nomPrenomRepondant,
                        lienRepondantAvecLeCm: lienRepondantAvecLeCm,
                      });
                    });
                  }

                  // ✅ Mise à jour temp
                  auth?.temp1Edit({
                    heure,
                    date: dateString,
                    couponMenage: auth?.menageCourant.numeroCoupon || auth?.menageCourant.coupon || "",
                  });

                  // ✅ UNE SEULE navigation
                  navigation.navigate("Identification du ménage");
                } catch (error) {
                  console.error("Erreur Realm :", error);
                  Alert.alert("Erreur", "Une erreur est survenue");
                } finally {
                  if (realm && !realm.isClosed) {
                    realm.close();
                  }
                }
              }

              /* async () => {
            let exist: any = [];
            const key: any = await getRealmKey2();
            let realm = new Realm({
              path: "rsucollecte.realm",
              encryptionKey: new Uint8Array(key),
            });
            exist = realm
              .objects("date_debut")
              .filtered(`numeroMenage=='${auth?.menageCourant.code}'`);

            if (exist.length > 0) {
              console.log("date debut existante ", exist[0].date);

              realm.write(() => {
                (exist[0].nomPrenomRepondant = nomPrenomRepondant),
                  (exist[0].lienRepondantAvecLeCm = lienRepondantAvecLeCm);
              });

              navigation.navigate("Identification du ménage");

            } else {
               let exist2:any=[] 
               exist2= realm
              .objects("date_debut")
              .filtered(`qrcode=='${qrcode}'`);
              if(exist2.length>0){
                Alert.alert("Echec","Ce QrCode a déja été utilisé")
              }
              else{
                  realm.write(() => {
                realm.create("date_debut", {
                  numeroMenage: auth?.menageCourant.code,
                  heure: heure,
                   qrcode: qrcode,
                  date: dateString,
                  nomPrenomRepondant: nomPrenomRepondant,
                  lienRepondantAvecLeCm: lienRepondantAvecLeCm,
                });
              });

              }
            
              realm.close();
              navigation.navigate("Identification du ménage");

            }
            auth?.temp1Edit({
              heure: date
                .toISOString()
                .split("T")[1]
                .split(".")[0]
                .substring(0, 5),
              date: date.toISOString().split("T")[0],
              couponMenage: auth?.menageCourant["coupon"],
            });
          }*/
            }
          >
            <Text style={{ textAlign: "center", color: "white", fontSize: 20 }}>
              Suivant
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

const SCAN_SIZE = 220;
// define your styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",

    padding: 30,
    backgroundColor: "#f8f8ff",
    height: "100%",
    borderRadius: 10,
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "center",
    alignItems: "center",
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
  },

  overlayBlock: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.65)",
  },

  scanArea: {
    width: SCAN_SIZE,
    height: SCAN_SIZE,
    borderRadius: 12,
    borderWidth: 3,
    borderColor: "#00E676",
  },

  btn: {
    flex: 1,
    marginBottom: 20,
    padding: 10,
    paddingVertical: 10,
    marginHorizontal: 4,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    alignItems: "center",
    backgroundColor: "white",
  },
  btnText: {
    color: "white",
    fontWeight: "600",
    fontSize: 20,
  },
  btnPrimary: {
    backgroundColor: "#0000ff",
    borderColor: "#0000ff",
  },
  btnPrimaryText: {
    color: "white",
  },

  tText2: {
    color: "black",
    textAlign: "left",
    fontFamily: fonts.SemiBold,
    fontSize: 20,
    width: "80%",
  },

  tInput2: {
    borderWidth: 2,
    width: "80%",
    marginTop: 10,
    borderRadius: 5,
    marginBottom: 12,
    backgroundColor: "white",
    color: "black",
    textAlign: "left",
    borderColor: "#0000ff",
  },

  tInput: {
    width: "80%",
    marginTop: 10,
    borderWidth: 2,
    borderColor: "#0000ff",
    borderRadius: 5,
    marginBottom: 12,
    backgroundColor: "gray",
    color: "white",
    textAlign: "center",
  },
  tText: {
    color: "white",
    textAlign: "center",
    fontFamily: fonts.SemiBold,
    width: "80%",
  },
  drop: { color: "black", fontSize: 20, width: "80%" },
  selectT: {
    fontSize: 20,
    fontFamily: fonts.Bold,
    color: "black",
    width: "80%",
  },
  cancelText: {
    color: "#fff",
    fontSize: 14,
    fontFamily: fonts.Bold,
  },
  scanText: {
    color: "white",
    fontSize: 18,
    fontFamily: fonts.Bold,
    textAlign: "center",
    marginBottom: 60,
  },

  /* Cadre de scan */
  marker: {
    width: 220,
    height: 220,
    borderRadius: 12,
    borderWidth: 3,
    borderColor: "#00E676", // vert pro
  },

  container2: {
    backgroundColor: "black",
    width: 500,
    height: 200,
    margin: 100,
    alignItems: "center",
  },

  camera: {
    height: "80%",
  },

  /* Bouton annuler */

  cancelBtn: {
    position: "absolute",
    top: 50,
    left: 20,
    zIndex: 10,
    backgroundColor: "rgba(0,0,0,0.6)",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
});

//make this component available to the app
export default DateHeure;
