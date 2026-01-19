const config = {
    ApiPath : 'http://localhost:3000',
    headers : () => { 
        const token = localStorage.getItem('token')
        return {
            headers : {
                Authorization : `Bearer ${token}`
            }
        }
    }
}

export default config