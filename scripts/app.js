console.log('JS loaded!!')
const app = Vue.createApp({
    data(){
        return{
            city1:'London',//weather
            province1:'Ontario',//weather
            country1:'Canada',//weather
            word1:'',//dictionary
            user_profile: [],
            weather_data: [],
            dictionary:[]
        }
    },
    created(){
        this.fetchUserProfile();
        this.fetchWeather();
        //this.fetchDictionary();
    },

    methods:{
        //For random user profile
        fetchUserProfile(){
            fetch('https://comp6062.liamstewart.ca/random-user-data')
            .then(response => {
                if(response.ok){
                    return response.json();
                }
                else{
                    console.log('An error occured. Please try Again.');
                }
            })
            .then(userData=>{
                this.user_profile=userData.user_profile;
            })
            .catch(error=>{
                console.log('Total Failure');
            });
        },
        //for weather data
        fetchWeather(){
            fetch(`https://comp6062.liamstewart.ca/weather-data?city=${this.city1}&province=${this.province1}&country=${this.country1}`)
            .then(response => {
                if(response.ok){
                    return response.json();
                }
                else{
                    console.log('An error occured. Please try Again.');
                }
            })
            .then(data=>{
                this.weather_data=data.weather_data;
            })
            .catch(error=>{
                console.log('Total Failure');
            });
        },
        //for dictionary
        fetchDictionary(){
            fetch(`https://comp6062.liamstewart.ca/api/define?word=${this.word1}`)
            .then(response => {
                if(response.ok){
                    return response.json();
                }
                else{
                    console.log('An error occured. Please try Again.');
                }
            })
            .then(dictionaryData=>{
                this.dictionary=dictionaryData;
            })
            .catch(error=>{
                console.log('Total Failure');
            });
        }


    }

});

app.mount('#app');