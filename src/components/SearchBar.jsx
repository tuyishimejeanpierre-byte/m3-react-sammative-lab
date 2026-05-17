 function SearchBar({searchTerm, setSearchTerm}){

    return(
        <div>
<input 
type="text"
placeholder="Search coffee"
value={searchTerm}
onChange={(e) => setSearchTerm(e.target.value)} 
/>
        </div>
    )
 }
 export default SearchBar