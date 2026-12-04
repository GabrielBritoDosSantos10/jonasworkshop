
import { customers } from './customers.js';
import { devices } from './devices.js';
import { repairs } from './repairs.js';

let currentCase = null;
let lastCaseId = null;

const repairByDescription = {
    screen: 'screen_repair',
    battery: 'battery_repair',
    charging_port: 'charging_port_repair'
};

export function generateRandomCase() {
    const availableCases = devices
        .map(device => {
            const customer = customers.find(
                c => c.id === device.customerId
            );

            const component = device.description.toLowerCase().includes('tela')
                ? 'screen'
                : device.description.toLowerCase().includes('bateria')
                    ? 'battery'
                    : device.description.toLowerCase().includes('carrega')
                        ? 'charging_port'
                        : null;

            const repairId = repairByDescription[component];

            const repair = repairs.find(
                r => r.id === repairId
            );

            if (!customer || !repair || !component) {
                return null;
            }

            if (!device.repairableComponents.includes(component)) {
                return null;
            }

            return {
                id: device.id,
                customer,
                device,
                repair,
                component
            };
        })
        .filter(Boolean);
        console.log('CASOS DISPONÍVEIS:', availableCases);
        console.log('QUANTIDADE DE CASOS:', availableCases.length);


    let options = availableCases.filter(
        item => item.id !== lastCaseId
    );

    if (options.length === 0) {
        options = availableCases;
    }

        const selected = options[
            Math.floor(Math.random() * options.length)
        ];

    currentCase = selected;
    lastCaseId = selected.id;
        console.log('CASO SORTEADO:', currentCase);
    return currentCase;
}

export function getCurrentCase() {
    return currentCase;
}

export function clearCurrentCase() {
    currentCase = null;
}
