const schemes=[
    {
        id: 1,
        name: "National Scholarship Scheme",
        category: "Education",
        state: "All India"
    },
    {
        id: 2,
        name: "Telangana Rythu Bandhu",
        category: "Agriculture",
        state: "Telangana"
    },
    {
        id: 3,
        name: "Post Matric Scholarship",
        category: "Education",
        state: "All India"
    }

    
]

//business logic: retireve all schemes
export const fetchAllSchemes=()=>{
    return schemes;
}