export interface Caracteristique
{
numOrdre: any,
nomMembre: string,
prenomMembre: string,
surnomMembre: string,
telephoneMembre: string,
sexeMembre: string,
dateNaissance: any,
possessionActeNais: string,
age: any,
typeDocument: string,
refDocument: string,
etatMatrimonial: string,
lienParent: string,
repondantMenage: string,
photo: any,
statut: string,
numWuri: string,
etatPereBiologique: string,
etatMereBiologique: string,
numOrdreBiologique: string,
numOrdreResponsable: string,
handicapMajeur: string,
scolariseActuel: string,
niveauEtude: string,
categorieSociauxPro: string,
}

///////////////////////////////////////////////////

export interface Identification
{
codeRegion: any
nomRegion: string
codeProvince: any
nomProvince: string
codeCommune: any
nomCommune: string
milieuResidence: string
codeLocalite: any
nomLocalite: string
nomQuartier: string
longitude: any
latitude: any
numMenage: any
tailleMenage: any
}

////////////////////////////////////////////////////////////


export interface Localite {
    codeRegion: any
    nomRegion: string
    codeProvince: any
    nomProvince: string
    codeCommune: any
    nomCommune: string
    milieuResidence: string
    codeLocalite: any
    nomLocalite: string
}

//////////////////////////////////////////////////////////////////
export interface LogementEau {
    zoneResidence: string,
    typeLogement: string,
    principaleSoureEau: string,
    natureMureBatiment: string,
    natureToitBatiment: string,
    natureSolBatiment: string,
    principalModeEclairage: string,
    typeAisance: string,
    statutOccupationLog: string,
    principaleSourceEnergie: string,
    nombrePieceLogement: any
}
////////////////////////////////////////////////////////////////////
export interface MenagePre {
    numMenage: any,
    nomRepondant: string,
    prenomRepondant: string,
    surnomRepondant: string,
    telRepondant: string,
    tailleMenage: any,
    }
    
///////////////////////////////////////////////////////////////////////
export interface MoyenExistence {
    superficieTotalTerre: any,
    superficieExploitee: any,
    superficieTotalCultureViv: any,
    superficieTotalCultureRent: any,
    nombreRepasJours: any,
    recoursAide: string,
    origine: string,
    possessionAnimaux: string,
    camelin: any,
    bovins: any,
    caprins: any,
    ovins: any,
    equins: any,
    asins: any,
    porcins: any,
    volaille: any,
    autres: any,
    nombreTotalAnimaux: any
}
/////////////////////////////////////////////////////////////////////////////
export interface PossessionBien {
    //////Bien Productif//////////////////
    tracteur: any,
    pulvérisateur: any,
    multiculteur: any,
    charrette: any,
    charrue: any,
    houeAsineEtoile: any,
    animauxdetrait: any,
    semoir: any,
    groupeMotoPompe: any,
    pompeManuelle: any,
    petitEquipementAgricole: any,
    panneauxSolaires: any,
    brouette: any,
    poussePousse: any,
    camionnette: any,
    tricycleUtilitaire: any,
    refrigerateurCongélateur: any,
    machineCoudre: any,
    nombreTotalBienProductif: any,
    //////Bien non Productif///////////////
    auto: any
    moto: any
    velo: any
    television: any
    posteRadio: any
    climatisseur: any
    telephoneMobile: any
    cuisinière: any
    foyerAmeliorer: any
    matelas: any
    decodeur: any
    plaqueSolaire: any
    nombreTotalBienNonProductif: any
}
/////////////////////////////////////////////////////////////////////
export interface RenseignementControle 
{
date: any,
codeAgent: any,
nomPrenom: string,
contact: string,
codeControleur: string,
nomPrenomControleur: string,
contactControleur: string,
heureDebut: string,
heureFin: string,
duree: any
}

////////////////////////////////////////////////////////////////////////
export interface ServiceSociaux {
    satisfactionFinanciereEducation: string,
    raisonsDiffEducation: string
    satisfactionFinanciereSante: string,
    raisonsDiffSante: string,
    prioriteCentreSante: string,
    affiliationMutuelSante: string
    couvertureAssureMaladie: string
}