const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.textContent = open ? '×' : '☰';
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.textContent = '☰';
    });
  });
}

document.querySelectorAll('[data-year]').forEach((node) => {
  node.textContent = new Date().getFullYear();
});

const form = document.querySelector('#distance-form');

if (form) {
  const areaSelect = document.querySelector('#destination');
  const neighborhoodSelect = document.querySelector('#neighborhood');
  const streetInput = document.querySelector('#street-address');
  const houseInput = document.querySelector('#house-number');
  const streetList = document.querySelector('#area-streets');
  const output = document.querySelector('#distance-result');
  const button = form.querySelector('button');
  const orderForm = document.querySelector('#order-form');
  let calculatedOrder = null;
  let revision = 0;
  function resetOrder() {
    revision += 1;
    calculatedOrder = null;
    if (!orderForm) return;
    const area = areaSelect.value;
    const neighborhood = neighborhoodSelect.value;
    const street = streetInput.value.trim();
    const house = houseInput.value.trim();
    const service = document.querySelector('#service-choice');
    if (!area || !neighborhood || !street || !house || !service.value) {
      orderForm.hidden = true;
      return;
    }
    const base = Number(service.value);
    const address = [house, street, neighborhood, area, 'Lagos'].join(', ');
    const serviceName = service.options[service.selectedIndex].text.split(' — ')[0];
    calculatedOrder = { address, serviceName, base, travel: null, total: null, km: null };
    document.querySelector('#order-summary').textContent = serviceName + ' · ' + address +
      ' · Service ' + naira.format(base) + ' · Travel fee to be confirmed.';
    orderForm.hidden = false;
  }
  form.addEventListener('input', () => queueMicrotask(resetOrder));
  form.addEventListener('change', () => queueMicrotask(resetOrder));
  if (orderForm) {
    orderForm.addEventListener('submit', event => {
      event.preventDefault();
      if (!calculatedOrder) return;
      const clean = id => document.querySelector(id).value.trim().replace(/[\r\n]+/g, ' ');
      const order = calculatedOrder;
      const message = [
        'ELITE BARBER ORDER',
        'Name: ' + clean('#customer-name'),
        'Phone: ' + clean('#customer-phone'),
        'Service: ' + order.serviceName,
        'Address: ' + order.address,
        'Service price: ' + order.base,
        'Travel fee: ' + (order.travel === null ? 'To be confirmed' : order.travel),
        'Total: ' + (order.total === null ? 'Service ' + order.base + ' + travel to be confirmed' : order.total),
        'Distance km: ' + (order.km === null ? 'Not calculated' : order.km.toFixed(1)),
        'Preferred day: ' + (clean('#preferred-day') || 'To be agreed'),
        'Notes: ' + clean('#order-notes'),
        'Please confirm my booking.'
      ].join('\n');
      window.location.href = 'https://wa.me/2349072789682?text=' + encodeURIComponent(message);
    });
  }
  const naira = new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0
  });

  const neighborhoods = {
    Egbeda: ['Egbeda', 'Ijero', 'Idimu', 'Abule Idu', 'Akowonjo', 'Shasha', 'Gowon Estate'],
    Ikeja: ['Ikeja GRA', 'Opebi', 'Allen', 'Adeniyi Jones'],
    Agege: ['Agege', 'Dopemu', 'Pen Cinema', 'Oko-Oba'],
    'Abule Egba': ['Abule Egba', 'Meiran', 'Command', 'Ekoro'],
    Ipaja: ['Ipaja', 'Ayobo', 'Baruwa'],
    'Iyana Ipaja': ['Iyana Ipaja', 'Akinsanya'],
    Alimosho: ['Alimosho', 'Akowonjo', 'Egbeda', 'Shasha'],
    Ikotun: ['Ikotun', 'Ijegun', 'Isheri-Oshun'],
    Isheri: ['Isheri', 'Isheri-Oshun'],
    Oshodi: ['Oshodi', 'Bolade', 'Mafoluku'],
    'Ojodu Berger': ['Ojodu Berger', 'Ojodu'],
    Maryland: ['Maryland', 'Mende', 'Anthony Village'],
    Yaba: ['Yaba', 'Sabo', 'Onike'],
    Surulere: ['Surulere', 'Ojuelegba', 'Ijesha'],
    Ojuelegba: ['Ojuelegba', 'Ijesha'],
    'Lekki Phase 1': ['Lekki Phase 1', 'Lekki'],
    'Victoria Island': ['Victoria Island'],
    Ajah: ['Ajah', 'Addo', 'Sangotedo']
  };

  const streets = {
    Egbeda: ['Egbeda-Idimu Road', 'Shasha Road', 'Akowonjo Road'],
    Ijero: ['Ijero Road', 'Oduwale Street'],
    Idimu: ['Idimu Road', 'Egbeda-Idimu Road'],
    'Abule Idu': ['Oduwale Street', 'Abule Idu Road'],
    Akowonjo: ['Akowonjo Road'],
    Shasha: ['Shasha Road'],
    'Gowon Estate': ['Gowon Estate Road'],
    Ikeja: ['Allen Avenue', 'Opebi Road', 'Toyin Street'],
    'Ikeja GRA': ['Joel Ogunnaike Street', 'Isaac John Street'],
    Opebi: ['Opebi Road', 'Toyin Street'],
    Allen: ['Allen Avenue'],
    'Adeniyi Jones': ['Adeniyi Jones Avenue'],
    Agege: ['Old Abeokuta Road', 'Dopemu Road'],
    Dopemu: ['Dopemu Road'],
    'Pen Cinema': ['Old Abeokuta Road'],
    'Oko-Oba': ['Oko-Oba Road'],
    'Abule Egba': ['Lagos-Abeokuta Expressway', 'Meiran Road'],
    Meiran: ['Meiran Road'],
    Command: ['Command Road'],
    Ekoro: ['Ekoro Road'],
    Ipaja: ['Ipaja Road'],
    Ayobo: ['Ayobo Road'],
    Baruwa: ['Baruwa Road'],
    'Iyana Ipaja': ['Lagos-Abeokuta Expressway'],
    Akinsanya: ['Akinsanya Road'],
    Alimosho: ['Egbeda-Idimu Road', 'Shasha Road'],
    Ikotun: ['Ikotun-Idimu Road', 'Governor Road'],
    Ijegun: ['Ijegun Road'],
    'Isheri-Oshun': ['Isheri-Oshun Road'],
    Isheri: ['Isheri Road'],
    Oshodi: ['Agege Motor Road', 'Oshodi-Apapa Expressway'],
    Bolade: ['Bolade Street'],
    Mafoluku: ['Mafoluku Road'],
    'Ojodu Berger': ['Ogunnusi Road'],
    Ojodu: ['Ojodu Road'],
    Maryland: ['Ikorodu Road'],
    Mende: ['Mende Street'],
    'Anthony Village': ['Anthony Road'],
    Yaba: ['Herbert Macaulay Way'],
    Sabo: ['Sabo Road'],
    Onike: ['University Road'],
    Surulere: ['Adeniran Ogunsanya Street', 'Bode Thomas Street'],
    Ojuelegba: ['Western Avenue'],
    Ijesha: ['Ijesha Road'],
    'Lekki Phase 1': ['Admiralty Way', 'Freedom Way'],
    Lekki: ['Lekki-Epe Expressway'],
    'Victoria Island': ['Adeola Odeku Street', 'Akin Adesola Street'],
    Ajah: ['Lekki-Epe Expressway', 'Addo Road'],
    Addo: ['Addo Road'],
    Sangotedo: ['Sangotedo Road']
  };

  function updateNeighborhoods() {
    const area = areaSelect.value;
    neighborhoodSelect.replaceChildren(
      new Option(area ? 'Choose your neighborhood' : 'Choose an area first', '')
    );
    (neighborhoods[area] || []).forEach((name) => {
      neighborhoodSelect.add(new Option(name, name));
    });
    neighborhoodSelect.disabled = !area;
    streetInput.value = '';
    streetInput.disabled = true;
    streetInput.placeholder = 'Choose neighborhood first';
    streetList.replaceChildren();
    output.className = 'estimate-result';
    output.textContent = 'Choose your area, neighborhood, street and house number.';
  }

  function updateStreets() {
    const neighborhood = neighborhoodSelect.value;
    streetList.replaceChildren();
    (streets[neighborhood] || []).forEach((street) => {
      streetList.append(new Option(street, street));
    });
    streetInput.value = '';
    streetInput.disabled = !neighborhood;
    streetInput.placeholder = neighborhood
      ? 'Start typing or choose a suggested street'
      : 'Choose neighborhood first';
    output.className = 'estimate-result';
    output.textContent = 'Enter the house number to calculate the travel estimate.';
  }

  areaSelect.addEventListener('change', updateNeighborhoods);
  neighborhoodSelect.addEventListener('change', updateStreets);
  updateNeighborhoods();

  async function geocode(query) {
    const url = 'https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&countrycodes=ng&q=' + encodeURIComponent(query);
    const response = await fetch(url, { headers: { 'Accept-Language': 'en' } });
    if (!response.ok) {
      throw new Error('Location search is unavailable. Check your internet and try again.');
    }
    return response.json();
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const currentRevision = ++revision;
    const area = areaSelect.value;
    const neighborhood = neighborhoodSelect.value;
    const street = streetInput.value.trim();
    const house = houseInput.value.trim();
    const service = document.querySelector('#service-choice');
    const base = Number(service.value);

    if (!area || !neighborhood || !street || !house) {
      output.className = 'estimate-result error';
      output.textContent = 'Choose your area and neighborhood, then enter your street and house number.';
      return;
    }

    const address = [house, street, neighborhood, area, 'Lagos'].join(', ');
    button.disabled = true;
    button.textContent = 'CHECKING ROUTE…';
    output.className = 'estimate-result';
    output.textContent = 'Finding the driving distance from Egbeda, Lagos…';

    try {
      let found = await geocode(address + ', Nigeria');
      let fallback = '';
      if (!found.length) {
        found = await geocode(street + ', ' + neighborhood + ', ' + area + ', Lagos, Nigeria');
        fallback = 'House number not mapped, using street estimate. ';
      }
      if (!found.length) {
        found = await geocode(neighborhood + ', ' + area + ', Lagos, Nigeria');
        fallback = 'Using neighborhood estimate because the street could not be pinpointed. ';
      }
      if (!found.length) {
        found = await geocode(area + ', Lagos, Nigeria');
        fallback = 'Using area estimate because the address could not be pinpointed. ';
      }
      if (!found.length) {
        throw new Error('Could not find this area. Check the spelling or choose a nearby neighborhood.');
      }

      const origins = await geocode('Egbeda, Lagos, Nigeria');
      if (!origins.length) {
        throw new Error('Could not find the Egbeda starting point. Try again later.');
      }
      const origin = origins[0];
      const destination = found[0];
      const routeUrl = 'https://router.project-osrm.org/route/v1/driving/' +
        origin.lon + ',' + origin.lat + ';' + destination.lon + ',' + destination.lat + '?overview=false';
      const routeResponse = await fetch(routeUrl);
      if (!routeResponse.ok) {
        throw new Error('Route service is unavailable right now. Please try again.');
      }
      const routeData = await routeResponse.json();
      if (!routeData.routes?.length) {
        throw new Error('No driving route found. Check the street and try again.');
      }

      const km = routeData.routes[0].distance / 1000;
      const travel = Math.ceil(km * 200 / 500) * 500;
      const total = base + travel;
      if (currentRevision !== revision) return;
      const serviceName = service.options[service.selectedIndex].text.split(' — ')[0];
      calculatedOrder = { address, serviceName, base, travel, total, km };
      output.className = 'estimate-result success';
      output.replaceChildren();
      const title = document.createElement('strong');
      title.textContent = 'Total amount to pay: ' + naira.format(total);
      const details = document.createElement('span');
      details.textContent = naira.format(base) + ' service + ' + naira.format(travel) +
        ' travel. Approx. ' + km.toFixed(1) + ' km from Egbeda to ' + address + '.';
      const note = document.createElement('small');
      note.textContent = fallback + ' Travel estimate only. Confirm the final fare with the barber.';
      output.append(title, details, note);
      if (orderForm) {
        document.querySelector('#order-summary').textContent = serviceName + ' · ' + address +
          ' · Service ' + naira.format(base) + ' + travel ' + naira.format(travel) +
          ' = ' + naira.format(total);
        orderForm.hidden = false;
      }
    } catch (error) {
      output.className = 'estimate-result error';
      output.textContent = error.message + ' Please try again.';
    } finally {
      button.disabled = false;
      button.textContent = 'CALCULATE DISTANCE & PRICE →';
    }
  });
}
