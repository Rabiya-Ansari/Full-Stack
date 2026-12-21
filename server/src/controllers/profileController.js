
const profileController = {
    addFile: async (req, res) => {
        try {
            res.send({ message: 'Uploaded successfully' });
             console.log("File:", req.file);
            console.log("Body:", req.body);
        }
        catch (err) {
            console.log(err);
        }
    }


};

export default profileController;
