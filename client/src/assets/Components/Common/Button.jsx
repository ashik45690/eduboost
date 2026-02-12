export default function Button({variant , icon, val,click}) {
    
    console.log(variant);
    
    const Primary ='flex items-center gap-2 bg-indigo-600 cursor-pointer text-white px-16 py-2 rounded-full hover:bg-indigo-700 transition-all duration-300 mt-5';

    const Secondary = 'bg-indigo-600 text-white px-8 py-2 cursor-pointer rounded-md hover:bg-indigo-700 transition-all duration-300 mt-5';

    const  tertiory = "bg-indigo-600 text-white py-2 px-4 rounded-md font-medium hover:bg-indigo-700 transition-colors duration-300"
    
    return(
        <button className={variant === 'primary' ? Primary : null || variant === 'secondary' ? Secondary:null || variant ==="tertiory" ? tertiory :null} onClick={click}>
            {variant === 'primary' ? (<> {icon} Sign with Google </>):val }
        </button>
    )
}