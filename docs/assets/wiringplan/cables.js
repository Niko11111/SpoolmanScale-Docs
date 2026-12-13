/* Wiring plan: which Qwiic cables a build needs, counted from the plan itself. Pure, no DOM, so the
 * parts list's configurator and tools/wiringplan/check.mjs count the same way.
 *
 * A pin with "socket" in wiring.json sits in a Qwiic (STEMMA QT) socket; the value names the socket
 * on its part ("QL", "R", ...). Every net that joins two sockets is carried by a QT to QT cable;
 * every net that joins a socket to a soldered pin by a cable with an open end. A cable carries all
 * four nets between the same two places, so each pair of places counts once.
 */
(function (root) {
  "use strict";

  const OPEN_END = "open";

  function socketOf(data, ref) {
    const { partId, pinId } = root.WiringRoute.splitPinRef(ref);
    const socket = data.parts[partId].pins[pinId].socket;
    return socket ? `${partId}.${socket}` : null;
  }

  // The ends of a net present in this build, as their socket or OPEN_END for a soldered pin.
  function placesOf(data, net, choice) {
    const R = root.WiringRoute;
    const shown = (partId) => data.parts[partId] && R.matches(data.parts[partId].when, choice);
    return net.ends
      .filter((end) => shown(R.splitPinRef(end.pin).partId) && R.matches(end.when, choice))
      .map((end) => socketOf(data, end.pin) || OPEN_END);
  }

  // { qtToQt, openEnd }: how many cables of each kind this build needs, without spares.
  // An experimental distribution variant rewires the bus nets first, as it does in the plan.
  function count(input, picked) {
    const { data, choice } = root.WiringDistribute ? root.WiringDistribute.apply(input, picked) : { data: input, choice: picked };
    const qtToQt = new Set();
    const openEnd = new Set();
    for (const net of data.nets) {
      const places = placesOf(data, net, choice);
      if (places.length < 2) continue;
      const sockets = [...new Set(places.filter((p) => p !== OPEN_END))].sort();
      if (places.includes(OPEN_END)) sockets.forEach((s) => openEnd.add(s));
      else if (sockets.length === 2) qtToQt.add(sockets.join("|"));
    }
    return { qtToQt: qtToQt.size, openEnd: openEnd.size };
  }

  root.WiringCables = { count };
})(typeof globalThis !== "undefined" ? globalThis : this);
