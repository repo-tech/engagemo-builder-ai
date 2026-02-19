import React from "react";

// Customizable Area Start
import { SafeAreaView, StyleSheet, ActivityIndicator } from "react-native";
import { WebView } from "react-native-webview";
// Customizable Area End

import WhiteboardCollaborationController, {
  Props,
  configJSON,
} from "./WhiteboardCollaborationController";
export default class WhiteboardCollaboration extends WhiteboardCollaborationController {
  // Customizable Area Start
  // Customizable Area End
  constructor(props: Props) {
    super(props);
    // Customizable Area Start
    // Customizable Area End
  }

  // Customizable Area Start
  renderLoadingIndicator = () => {
    return (
      <ActivityIndicator color="#009688" style={styles.loader} size="large" />
    );
  };
  // Customizable Area End

  render() {
    // Customizable Area Start
    // Merge Engine - render- Start
    return (
      <SafeAreaView style={styles.container}>
        <WebView
          injectedJavaScript={`(function () {
            const meta = document.createElement("meta");
            meta.setAttribute(
              "content",
              "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no"
            );
            meta.setAttribute("name", "viewport");
            document.getElementsByTagName("head")[0].appendChild(meta);
          })();
          `}
          testID="webView"
          source={{ uri: configJSON.webViewpath }}
          scrollEnabled={false}
          style={styles.container}
          bounces={false}
          scalesPageToFit={true}
          renderLoading={this.renderLoadingIndicator}
          startInLoadingState={true}
        />
      </SafeAreaView>
    );
    // Merge Engine - render- End
    // Customizable Area End
  }
}

// Customizable Area Start
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loader: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
  },
});
// Customizable Area End
