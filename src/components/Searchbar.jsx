export default function Searchbar({value, setValue, placeholder, title}) {
    return (
        <div className="mb-2">
            <label htmlFor="serach-field">{title}</label>
            <input 
                type="text" 
                id="search-field" 
                className="form-control"
                placeholder={placeholder}
                value={value}
                onChange={(e) => setValue(e.target.value)}
            />
        </div>
    )
}