const baseUri = 'https://provestudyrest-hvfac5ezc7c0eway.swedencentral-01.azurewebsites.net/api/arts'
console.log(baseUri);
Vue.createApp({
    data() {
        return {
            nyliste:[],
            artlist: [],
            error: null,
            statuscode:null,
            getArtId: "",
            artId: "",
            artName:"",
            artType:"",
            artPrice: "",
            deleteArtId: ""
        }
    },
     created() {
        // created() is a life cycle method, not an ordinary method
        // created() is called automatically when the page is loaded
        console.log("created method called")
        this.getAllArt()
    },
    methods: {
        cleanList() {
            this.artlist = [];
            this.error = null;
            console.log("count art : " + this.artlist.length);
        },
        //Read this for an example: https://vuejs.org/v2/cookbook/using-axios-to-consume-apis.html
         getAllArt() {
            this.error = null;
             //axios call that returns all the elements from the webservice
            axios.get(baseUri)
            .then(response => {

             console.log("in function getAllArt");
             console.log("status code: "+ response.status );

             //add the returning data from the webservice to the variable carlists
             this.artlist = response.data;
             this.status = response.status;
              
             console.log("length of the artlist array " + this.artlist.length)

            })
            .catch(error => {
              //resultElement.innerHTML = generateErrorHTMLOutput(error);
              this.artlist = []
               this.error = error.message
              console.log("Error:" + this.error);
            })      
            
        },
        getById(id){
            this.error = null;
            //axios call that returns the items from a specified user 
            uri = baseUri +"/"+id
            axios.get(uri)
            .then(response => {
            
            console.log("Uri: " + uri)

             console.log("in function getById");
             console.log("status code: "+ response.status );

             //add the returning data from the webservice to the variable posts
            //  this.artlist = response.data;
             this.artlist = [];
             this.artlist.push(response.data);
             this.status = response.status;
              
             console.log("length of the artlist array " + this.artlist.length)
            })
            .catch(error => {
              this.artlist = []
              this.error = error.message
              console.log("Error:" + this.error);
            })      
        },
        PostArt(){
            this.error = null;
            axios.post(baseUri,{"ArtName":this.artName,"ArtType":this.artType,"ArtPrice":this.artPrice})
            .then(response => {
            
            console.log("URI: ")

             console.log("in post art");
             console.log("status code: "+ response.status );

             //add the returning data from the webservice to the variable posts
             //this.carlists = response.data;
             this.status = response.status;
              
             console.log("length of art array " + this.artlist.length)
            })
            .catch(error => {
              this.artlist = []
              this.error = error.message
              console.log("Error:" + this.error);
            })    
        },
        deleteById(id){
            this.error = null;
            uri = baseUri +"/"+id
            //axios call that returns the items from a specified user 
            axios.delete(uri)
            .then(response => {
            
            console.log("Uri: " + uri)

             console.log("in function getById");
             console.log("status code: "+ response.status );

             //add the returning data from the webservice to the variable posts
             this.artlist = response.data;
             this.status = response.status;
              
             console.log("length of the artlist array " + this.artlist.length)
            })
            .catch(error => {
              this.artlist = []
              this.error = error.message
              console.log("Error:" + this.error);
            })      
        }
        
       
       
    }
}).mount("#app")
