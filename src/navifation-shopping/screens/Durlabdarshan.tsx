import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from "react-native";
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import { RootStackPramList } from '../App'
import GradientText from '../Components/Gradient';
import { Icon } from 'react-native-paper';

type DurlabdarshanProps = NativeStackScreenProps<RootStackPramList, "Durlabdarshan">;

export default function Durlabdarshan({ navigation }: DurlabdarshanProps) {
    const [selectedFilter, setSelectedFilter] = useState<number | null>(null);

    const DATA = [
        {
          title: "Shree  Darshan",
          location: "Ujjain",
          time: "12/01/2025 11:40 AM",
          image: require("../assets/temple1.png"),
        },
        {
          title: "Shree Mahakaleshwar Darshan",
          location: "Ujjain",
          time: "12/01/2025 11:20 AM",
          image: require("../assets/temple2.png"),
        },
        {
          title: "Shree Mahakaleshwar Darshan",
          location: "Ujjain",
          time: "12/01/2025 11:07 AM",
          image: require("../assets/temple3.png"),
        },
      ];

  const contentData = [
    {
        id: 1,
        title: "Shree Mahakaleshwar Darshan",

        image: require('../assets/icon.png'),
    },
    {
        id: 2,
        title: "Shree Aarti",

        image: require('../assets/icon.png'),
    },
    {
        id: 3,
        title: "Shree Documentary",
        image: require('../assets/icon.png'),
    },
    {
        id: 4,
        title: "Shree Garbh Grih Darshan",
        image: require('../assets/icon.png'),
    },
    {
        id: 5,
        title: "Shree Aarti",
        image: require('../assets/icon.png'),
    }
  ]

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        <View style={styles.headerContainer}>

            <GradientText text="Durlabh " style={styles.logo} />
            <GradientText text="Darshan" style={styles.logo} />
            <View style={styles.langBox}>
                <Text style={styles.langText}>Eng</Text>
                <Text style={styles.langDivider}> | </Text>
                <Text style={styles.langText}>हिंदी</Text>
            </View>


            <Text style={styles.subTitle}>
            Premium Aarti and Darshan from different cities.
            </Text>
        </View>

{/* watch demo */}
    <View style={styles.demoBtnWrapper}>
        <TouchableOpacity style={styles.demoBtn}
        onPress={() => navigation.navigate('FlatCard')}>
            <Icon
                source={require('../assets/icon.png')}  
                size={20}
                color="#8E5D2E" 
            />
            <Text style={styles.demoBtnText}>Watch Demo</Text>
        </TouchableOpacity>
    </View>
{/* filters */}


        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterRow}
        >
          {contentData.map((item) => (
                <TouchableOpacity key={item.id} style={[styles.filterChip, selectedFilter === item.id && styles.filterChipSelected]}
                onPress={() => setSelectedFilter(item.id)}>
                  
                    <Icon source={item.image} size={20} color={selectedFilter === item.id ? "white" : "#8E5D2E"} />
                    <Text style={[styles.filterText, selectedFilter === item.id ? styles.filterTextSelected : styles.filterText]}>{item.title}</Text>
                  
                </TouchableOpacity>
          ))}
        </ScrollView>


{/* card for darshan show */}

        <View style={styles.cardContainer}>
        {DATA.map((item, index) => (
          <View style={styles.card} key={index}>
            <Image
              source={item.image}
              style={styles.cardImage}
              resizeMode="cover"
            />
            <View style={styles.cardInfo}>
              <View style={styles.cardTitleContainer}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Icon source={require('../assets/icon.png')} size={20} color="#8E5D2E" /> 
              </View>
              <View style={styles.cardLocationContainer}>
              <Icon source={require('../assets/icon.png')} size={20} color="#8E5D2E" /> 
              <Text style={styles.cardLocation}>{item.location}</Text>
              </View>
              <View style={styles.cardTimeContainer}>
                <Icon source={require('../assets/icon.png')} size={20} color="#8E5D2E" /> 
                <Text style={styles.cardTime}>{item.time}</Text>
              </View>
            </View>


            <TouchableOpacity style={styles.playBtn}
            onPress={() => navigation.navigate('Home')}>
              <Text style={{ fontSize: 20 }}>▶</Text>
            </TouchableOpacity>
          </View>
        ))}
        </View>
      </ScrollView>

    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white", 
  },


  headerContainer: {
    backgroundColor: '#FFEBDA',
    padding: 25,
    paddingTop: 30,
    flex:1,
    justifyContent:'center',
    alignItems:'center',
    borderRadius:25,
  },
  header: {
    paddingTop: 50,
    paddingHorizontal: 25,
    backgroundColor: 'FFEBDA',
    flexDirection:"column",
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    fontSize: 26,
    fontWeight: "700",
    color: "#8E5D2E",
  },
  langBox: {
    flexDirection: "row",
    alignItems: "center",
  },
  langText: {
    fontSize: 16,
    color: "#444",
  },
  langDivider: {
    fontSize: 16,
    color: "#888",
  },
  subTitle: {
    marginTop: 5,
    paddingHorizontal: 25,
    fontSize: 14,
    color: "#555",
  },
  filterChipSelected: {
    backgroundColor: "#5E3B1C",   // dark brown
    borderColor: "#5E3B1C",
    elevation: 4,
  },
  

  demoBtn: {
    flexDirection: "row",        
    alignItems: "center",       
    justifyContent: "center",   
    width: 246,
    height: 52,
    borderWidth: 1,
    borderColor: "orange",
    borderStyle: "solid",
    // borderGradient: {
    //   colors: ["#E27A19", "#FFD645"],
    //   start: { x: 0, y: 0 },
    //   end: { x: 1, y: 1 },
    // },
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 25,
    marginTop: 15,
    backgroundColor: "white",

  },
  demoBtnText: {
    marginLeft: 8,
    color: "#5E3B1C",
    fontSize: 16,
    fontWeight: "600",
  },
  demoBtnWrapper: {
    alignItems: "center",   // center horizontally
    marginTop: 10,
  },
  

  filterRow: {
    marginTop: 20,
    paddingLeft: 25,
  },
  filterChip: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 12,
    marginLeft: 10,
    elevation: 2,
    gap: 8,
  },
  filterText: {
    fontSize: 14,
    color: "#5E3B1C",
  },
  filterTextSelected: {
    color: "white",
  },

  card: {
    backgroundColor: "#FDEFE1",
    marginHorizontal: 25,
    marginTop: 20,
    borderRadius: 20,
    padding: 15,
    flexDirection: "row",
    elevation: 5,
    shadowColor: "#00000020",
  },
  cardImage: {
    width: 100,
    height: 100,
    borderRadius: 14,
    marginRight: 15,
  },
  cardInfo: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "700",
  },
  cardTitleContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  cardLocationContainer: {
    marginTop: 15,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  cardLocation: {
    marginTop: 3,
    fontSize: 14,
    color: "#7A6B54",
  },
  cardTime: {
    marginTop: 3,
    fontSize: 12,
    color: "#444",
  },
  cardTimeContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  playBtn: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 10,
    marginTop: 50,

   width: 50,
   height: 40,
    backgroundColor: "white",
    borderRadius: 10,
    gap: 8,
  },

  tabItem: {
    alignItems: "center",
  },
  tabText: {
    color: "white",
    fontSize: 12,
  },
  cardContainer: {
    backgroundColor: "white",

  },
});
