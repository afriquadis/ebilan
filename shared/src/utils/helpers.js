export function classNames(...classes) {
    return classes.filter(Boolean).join(' ');
}
export function formatDate(date) {
    const d = new Date(date);
    return d.toLocaleDateString('fr-FR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
}
export function calculateBMI(weight, height) {
    const heightInM = height / 100;
    return Math.round((weight / (heightInM * heightInM)) * 10) / 10;
}
export function getBMICategory(bmi) {
    if (bmi < 18.5)
        return 'Insuffisant';
    if (bmi < 25)
        return 'Normal';
    if (bmi < 30)
        return 'Surpoids';
    return 'Obésité';
}
//# sourceMappingURL=helpers.js.map