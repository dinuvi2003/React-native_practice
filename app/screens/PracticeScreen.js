import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, SafeAreaView, Image, TouchableWithoutFeedback, TouchableOpacity, TouchableHighlight, TouchableNativeFeedback, Button, Alert, Dimensions, useWindowDimensions } from 'react-native';
import { useDeviceOrientation } from "@react-native-community/hooks";

export default function App() {

  console.log("App executed");

  const handlePress = () => console.log("Text pressed");

   console.log(require("../assets/icon.png"));

  // console.log(Dimensions.get("screen"));
  console.log(useWindowDimensions());
  console.log(useDeviceOrientation());

  return (
    // <SafeAreaView style={styles.container}>
    //   <Text numberOfLines={1} onPress={handlePress}>
    //     Hello React Native! - A really really long text. Now I want to see what happens.
    //   </Text>

    //   <Image source={require("./assets/icon.png")}></Image> */}
    //   <TouchableWithoutFeedback onPress={() => console.log("Image tapped")}>
    //     <Image
    //       blurRadius={10}
    //       source={{
    //         width: 200,
    //         height: 300,
    //         uri: "https://picsum.photos/200/300"}}>
    //     </Image>
    //   </TouchableWithoutFeedback>

    //   <TouchableOpacity onPress={() => console.log("Image tapped")}>
    //     <Image
    //       source={{
    //         width: 200,
    //         height: 300,
    //         uri: "https://picsum.photos/200/300"}}>
    //     </Image>
    //   </TouchableOpacity>

    //   <TouchableHighlight onPress={() => console.log("Image tapped")}>
    //     <Image
    //       source={{
    //         width: 200,
    //         height: 300,
    //         uri: "https://picsum.photos/200/300"}}>
    //     </Image>
    //   </TouchableHighlight>

    //   <TouchableNativeFeedback onPress={() => console.log("Image tapped")}>
    //     <View style={{width: 100, height: 70, backgroundColor: 'dodgerblue'}}></View>
    //   </TouchableNativeFeedback>
    //   <StatusBar style="auto" />
    // </SafeAreaView>

    // <SafeAreaView style={[styles.container, containerStyle]}>
    //   <Button title="Click me" onPress={() => Alert.alert("My Title", "My message", [
    //     {text: "Yes", onPress: () => console.log("Yes")},
    //     {text: "No", onPress: () => console.log("No")},
    //   ])}/>

    //   <Button title="Click me" onPress={() => Alert.prompt("My Title", "My message", text => console.log(text))}/>
    // </SafeAreaView>

    <View style={{
      backgroundColor: '#fff', 
      flex: 1, 
      flexDirection: 'row', 
      justifyContent: 'center', //flex-end,flex-start,space-around,space-evenly,space-between
      alignItems: 'center', //baseline,flex-end,flex-start,stretch
      alignContent: 'center',
      flexWrap: 'wrap'
    }}>
      <View style={{backgroundColor: 'dodgerblue', height: 300, alignSelf: 'flex-start', flexBasis: 100, flex: 1}}/>
      <View style={{backgroundColor: 'gold', width: 100, height: 200}}/>
      <View style={{backgroundColor: 'tomato', width: 100, height: 100}}/>
      <View style={{backgroundColor: 'grey', width: 100, height: 100}}/>
      <View style={{backgroundColor: 'greenyellow', width: 100, height: 100}}/>
    </View>
    
  );
}

const containerStyle = {backgroundColor: "orange"}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    // alignItems: 'center',
    // justifyContent: 'center',
  },
});
