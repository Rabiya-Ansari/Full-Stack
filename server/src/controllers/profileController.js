
const profileController = {
    addFile: async (req, res) => {
        try {
            res.send({ message: 'Uploaded successfully' });
        }
        catch (err) {
            console.log(err);
        }
    }


};

export default profileController;
