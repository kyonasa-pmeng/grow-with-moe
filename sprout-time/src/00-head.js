window.__ModuleLoader__.load({
  id: '@local/sprout-time',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const { useEffect, useMemo, useRef, useState } = React;

    const NS = 'sprout-time';
    const STORE_KEY = 'sprouttime.save.v1';
