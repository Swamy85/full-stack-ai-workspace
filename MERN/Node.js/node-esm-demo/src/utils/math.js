// Calculate average salary value for demonstration

function calculateJobCount(jobs) {
    return jobs.length;
}

function calculateSalaryAverage(salaries) {
    const total = salaries.reduce((sum, salary) => {
        return sum + salary;
    }, 0);

    return total / salaries.length;
}

// Named exports
export {
    calculateJobCount,
    calculateSalaryAverage
};