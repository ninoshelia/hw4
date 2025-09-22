const company = {
    name: "TechNova Solutions",
    headquarters: "Tbilisi",
    departments: {
        development: {
            manager: "Nino Beridze",
            teams: [
                {
                    teamName: "Frontend",
                    members: [
                        { name: "Nika", role: "Developer", salary: 2000, projects: ["Website Redesign", "Landing Page"] },
                        { name: "Ana", role: "Intern", salary: 800, projects: ["Landing Page"] }
                    ]
                },
                {
                    teamName: "Backend",
                    members: [
                        { name: "Luka", role: "Developer", salary: 2200, projects: ["API System", "Database Migration"] },
                        { name: "Mariam", role: "Lead Developer", salary: 3000, projects: ["API System"] }
                    ]
                }
            ]
        },
        marketing: {
            manager: "Giorgi Mchedlidze",
            teams: [
                {
                    teamName: "Digital Marketing",
                    members: [
                        { name: "Dato", role: "SEO Specialist", salary: 1500, projects: ["Google Ads", "SEO Audit"] },
                        { name: "Salome", role: "Content Creator", salary: 1300, projects: ["Blog Posts", "Email Campaign"] }
                    ]
                }
            ]
        }
    }
};


// Print the company name in uppercase and the headquarters in lowercase.
console.log("company name: ", company.name.toUpperCase(), "headquarters: ", company.headquarters.toLowerCase())

// Loop through all departments using for...in.
// Print the department name (uppercase) and the manager’s name.
for (const dept in company.departments) {
    console.log(dept.toUpperCase(), company.departments[dept].manager.toLowerCase())
}

// Inside each department, loop through all teams using a for loop.
// Print the team name in uppercase.
for(let dep in company.departments){
    let teams= company.departments[dep].teams;
    for (let i = 0; i < teams.length; i++) {
        console.log(teams[i].teamName.toUpperCase());
        
    }
}

// For each member in a team:
// Print their name in uppercase and their role in lowercase.
// Use a ternary operator to check if salary ≥ 2000 → "High Salary" else "Low Salary".0
for(let dpt in company.departments){
    let teams= company.departments[dpt].teams;
    for(let team in teams){
        let member= teams[team].members;
        for(mem in member){
            let m = member[mem];
            let salaryStatus= m.salary>= 2000? "High Salary" :"Low Salary";
            console.log(`${m.name.toUpperCase()} - ${m.role.toLowerCase()} - ${salaryStatus}`)
            
        }
    }
}

// Print all the projects each member is working on (loop through the projects array).
for(let dpt in company.departments){
    let teams= company.departments[dpt].teams;
    for(let team in teams){
        let member= teams[team].members;
        for(mem in member){
            let m = member[mem];
            for(let project in m.projects){
                console.log(m.projects[project])

            }
            
        }
    }
}