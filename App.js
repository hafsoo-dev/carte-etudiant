import { Image, StyleSheet, View } from 'react-native';
export default function App() {
return (
<View style={styles.container}>
<Image
source={require('./assets/emsi.png')}
style={styles.logo}
resizeMode="contain"
/>
<text style={style.schoolName}>emsi maarif</text>
<Text style={styles.label}>Nom : <Text
style={styles.value}>Elmobarik</Text></Text>
<Text style={styles.label}>Prénom : <Text
style={styles.value}>Hafsa</Text></Text>
<Text style={styles.label}>Année universitaire : <Text
style={styles.value}>2025 / 2026</Text></Text>
</View>
);
}
const styles = StyleSheet.create({
container: {
flex: 1,
justifyContent: 'center',
alignItems: 'center',
backgroundColor: '#f6f7fb',
},
logo: {
width: 200,
height: 200,
},
schoolName:{
    fontSize: 22,
    fontWeight:'bold',
    color:'#1f2937',
    marginTop:20,
    letterSpacing:1,
    flexDirection:'row',
    justifyContent:'space-around',
},
info: {
alignItems: 'center',
gap: 8,
},
label: {
fontSize: 16,
color: '#6b7280',
fontWeight: '500',
},
value: {
fontSize: 17,
color: '#111827',
fontWeight: 'bold',
},
});