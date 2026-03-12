import React from 'react';

type Props = {
    params: {id:number}
}

const page = async ({params}:Props) => {

    const {id} = await params
    
    console.log(id)
    return (
        <div>
            This is Product -{id} Details page 
        </div>
    );
};

export default page;