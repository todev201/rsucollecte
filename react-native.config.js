module.exports={
    project:{
      ios:{},
      android:{}
    },
    assets:['./assets/fonts'],

    commands: [
      {
        name: 'ignore-warnings',
        func: () => {
          console.disableYellowBox = true;
          console.warn = () => {};
        },
      },
    ],
  }
  