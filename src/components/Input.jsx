function Input({ name, type, value, change, options, pattern }) {

    const styleDiv = 'pb-3.5'
    const styleLabel = 'ml-0.5 inline-block w-25 capitalize font-black text-right pr-3'
    const styleInput = 'bg-white border border-black w-60 pl-0.5'

    if(type === 'select'){
        return (
            <div className={styleDiv}>
                <label className={styleLabel} htmlFor={name}>{name}: </label>
                <select className={styleInput} name={name} id={name} value={value} onChange={e => change(e.target.value)} required>
                    {options.map(option => <option key={option.id} value={option.value}>{option.text}</option>)}
                </select>
            </div>
        )
    }else{
        return (
            <div className={styleDiv}>
                <label className={styleLabel} htmlFor={name}>{name}: </label>
                <input className={styleInput} name={name} id={name} type={type} value={value} onChange={e => change(e.target.value)} pattern={pattern} required/>
            </div>
        )
    }
}

export default Input