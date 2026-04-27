export const getUser = () => {
    try {
        return JSON.parse(localStorage.getItem('user'));
    } catch (err) {
        return null;
    }
};

export const isAuthenticated = () => {
    return !!getUser();
};