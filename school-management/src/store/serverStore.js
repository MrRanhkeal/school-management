export const setServerStatus = (status) => {
    localStorage.setItem('serverStatus', status); 
}
export const getServerStatus = () => {
    return localStorage.getItem('serverStatus');
}