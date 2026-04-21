function fetchRecord(id) {
    return new Promise((resolve, reject) => {
        if(!id){
            reject("Error: No ID provided");
            return;
        }

        setTimeout(() => {
            resolve({
                id: id,
                name: "Sample Account"
            });
        }, 500);
    });
}


fetchRecord(null)
    .then(result => {
        console.log(result);
    })
    .catch(error => {
        console.log(error);
    });

    fetchRecord("001")
    .then(result => {
        console.log(result);
    })
    .catch(error => {
        console.log(error);
    });


    async function testSuccess() {
        try {
            const result = await fetchRecord("001");
            console.log(result);
        }catch (error) {
            console.log(error);
        }
    }

    testSuccess();