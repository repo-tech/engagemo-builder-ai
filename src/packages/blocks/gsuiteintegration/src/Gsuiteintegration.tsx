import React from "react";

// Customizable Area Start
import {
  View,
  StyleSheet,
  Button,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  FlatList
} from "react-native";


// Merge Engine - import assets - Start
// Merge Engine - import assets - End

// Merge Engine - Artboard Dimension  - Start
// Merge Engine - Artboard Dimension  - End
// Customizable Area End

import GsuiteintegrationController, {
  Props,
  configJSON,
} from "./GsuiteintegrationController";

export default class Gsuiteintegration extends GsuiteintegrationController {
  constructor(props: Props) {
    super(props);
    // Customizable Area Start
    // Customizable Area End
  }

  // Customizable Area Start 


 
  // Customizable Area End

  render() {
    // Customizable Area Start
    // Merge Engine - render - Start
    return (
      <View style={styles.container}>
     
         {!this.state.userIsSignedIn? <Button testID="btnSignIn" title={configJSON.textGoogleSiginButton} {...this.btnSignInProps}/>:<></>}
        {this.state.uploading? 
                  <View style={styles.loaderContainer}><ActivityIndicator/> 
                       <Text>{configJSON.labelUpoading}</Text>
                </View>:<></>}
        {this.state.userIsSignedIn?
          <View style={styles.buttonsView}>
         </View>
        
        :<></>}
        
          <FlatList
          testID="filesFlatlist"
          keyExtractor={(item)=>item.id}
          data={this.state.googleDocsData}
          renderItem={({item})=>(
            <View style={styles.docsCardContainer} >
              <Text>{item.name}</Text>
              <TouchableOpacity testID={`btn-${item.name}`} onPress={()=> this.loadInBrowser(item.webViewLink)}>
                <View >
                  <Text style={styles.textLink}>{configJSON.labelTextLink}</Text>
                </View>
              </TouchableOpacity>
            </View>
          )}
          />
    
  </View>
);
// Merge Engine - render - End
// Customizable Area End
  }
}

// Customizable Area Start
const styles = StyleSheet.create({
  loaderContainer:{flexDirection:"row"},
  textLink:{
    color:"#00f"
  },
  docsCardContainer:{width:"90%",paddingHorizontal:"2%",elevation:4,backgroundColor:"#fff",marginVertical:"2%",marginHorizontal:"2%"},
  container: {
    flex: 1,
    padding: 16,
    marginLeft: "auto",
    marginRight: "auto",
    width:"100%",
    maxWidth: 650,
    backgroundColor: "#ffffffff",
  },
  buttonsView:{flexDirection:"row",justifyContent:"space-between",flexWrap:"wrap"}
});
// Customizable Area End