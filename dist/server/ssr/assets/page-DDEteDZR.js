import { a as require_react, o as __toESM, t as require_jsx_runtime } from "../index.js";
import { a as getHorizonSection, o as horizonSections, t as createFrameLoop } from "./frame-loop-CQmxqMID.js";
import { n as profile, t as pharmacyProject } from "./portfolio-profile-Dr4ggQ5w.js";
//#region node_modules/lucide-react/dist/esm/shared/src/utils/toKebabCase.mjs
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
/**
* @license lucide-react v1.46.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var toKebabCase = (string) => string?.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
//#endregion
//#region node_modules/lucide-react/dist/esm/shared/src/utils/toLucideIconData.mjs
/**
* @license lucide-react v1.46.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
function toLucideIconData(iconName, iconNode, aliases = []) {
	if (iconNode == null) throw new Error("[lucide]: iconNode is required when icon name is used");
	return {
		name: toKebabCase(iconName),
		size: 24,
		node: iconNode,
		...aliases.length > 0 ? { aliases } : {}
	};
}
//#endregion
//#region node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs
/**
* @license lucide-react v1.46.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var toCamelCase = (string) => {
	let out = "";
	let upperNext = false;
	for (const ch of string) {
		if (ch === "-" || ch === "_" || ch <= " ") {
			upperNext = out.length > 0;
			continue;
		}
		if (out.length === 0) out += ch.toLowerCase();
		else out += upperNext ? ch.toUpperCase() : ch;
		upperNext = false;
	}
	return out;
};
//#endregion
//#region node_modules/lucide-react/dist/esm/shared/src/utils/toPascalCase.mjs
/**
* @license lucide-react v1.46.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var toPascalCase = (string) => {
	const camelCase = toCamelCase(string);
	return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
};
//#endregion
//#region node_modules/lucide-react/dist/esm/shared/src/utils/mergeClasses.mjs
/**
* @license lucide-react v1.46.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var mergeClasses = (...classes) => classes.filter((className, index, array) => {
	return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
}).join(" ").trim();
//#endregion
//#region node_modules/lucide-react/dist/esm/shared/src/build/defaultAttributes.mjs
/**
* @license lucide-react v1.46.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var defaultAttributes = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": 2,
	"stroke-linecap": "round",
	"stroke-linejoin": "round"
};
//#endregion
//#region node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconNode.mjs
/**
* @license lucide-react v1.46.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
function isDefined(value) {
	return value !== null && value !== void 0;
}
function buildLucideIconNode(icon, params = {}) {
	const attributeNames = params.attributeNames ?? {};
	const getAttributeName = (attributeName) => attributeNames[attributeName] ?? attributeName;
	const viewBoxWidth = icon.size ?? icon.width ?? defaultAttributes["width"];
	const viewBoxHeight = icon.size ?? icon.height ?? defaultAttributes["height"];
	const aliasClassNames = icon.aliases?.filter((alias) => typeof alias === "string" && alias.trim() !== "").map((alias) => `lucide-${alias}`) ?? [];
	const iconClassNames = [...icon.name ? [`lucide-${icon.name}`] : [], ...aliasClassNames];
	const classNamesFromClassName = params.className?.split(" ").filter(Boolean) ?? [];
	const className = params.includeDefaultClasses === false ? mergeClasses(...classNamesFromClassName) : mergeClasses("lucide", ...iconClassNames, ...classNamesFromClassName);
	const calculatedStrokeWidth = params.absoluteStrokeWidth ? Number(params.strokeWidth ?? defaultAttributes["stroke-width"]) * Number(icon.size ?? icon.width ?? defaultAttributes["width"]) / Number(params.size ?? params.width ?? defaultAttributes["width"]) : params.strokeWidth ?? defaultAttributes["stroke-width"];
	return [
		"svg",
		{
			...Object.entries(defaultAttributes).reduce((attrs, [attrName, value]) => {
				attrs[getAttributeName(attrName)] = value;
				return attrs;
			}, {}),
			..."color" in params && params.color && { [getAttributeName("stroke")]: params.color },
			..."size" in params && isDefined(params.size) && {
				[getAttributeName("width")]: params.size,
				[getAttributeName("height")]: params.size
			},
			..."width" in params && isDefined(params.width) && { [getAttributeName("width")]: params.width },
			..."height" in params && isDefined(params.height) && { [getAttributeName("height")]: params.height },
			[getAttributeName("stroke-width")]: calculatedStrokeWidth,
			...className && { [getAttributeName("class")]: className },
			[getAttributeName("viewBox")]: `0 0 ${viewBoxWidth} ${viewBoxHeight}`,
			...params.hasA11yProp === false ? { [getAttributeName("aria-hidden")]: "true" } : {},
			..."attributes" in params && params.attributes
		},
		icon.node.map((child) => {
			const [name, attrs, children] = child;
			const nextAttrs = params.nonScalingStroke ? {
				[getAttributeName("vector-effect")]: "non-scaling-stroke",
				...attrs
			} : attrs;
			return children ? [
				name,
				nextAttrs,
				children
			] : [name, nextAttrs];
		})
	];
}
//#endregion
//#region node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconForReact.mjs
/**
* @license lucide-react v1.46.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
function buildLucideIconForReact(icon, params = {}) {
	return buildLucideIconNode(icon, {
		...params,
		attributeNames: {
			...params.attributeNames,
			class: "className",
			"stroke-width": "strokeWidth",
			"stroke-linecap": "strokeLinecap",
			"stroke-linejoin": "strokeLinejoin",
			"vector-effect": "vectorEffect"
		}
	});
}
//#endregion
//#region node_modules/lucide-react/dist/esm/shared/src/utils/hasA11yProp.mjs
/**
* @license lucide-react v1.46.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var hasA11yProp = (props) => {
	for (const prop in props) if (prop.startsWith("aria-") || prop === "role" || prop === "title") return true;
	return false;
};
//#endregion
//#region node_modules/lucide-react/dist/esm/context.mjs
/**
* @license lucide-react v1.46.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var LucideContext = (0, import_react.createContext)({});
var useLucideContext = () => (0, import_react.useContext)(LucideContext);
//#endregion
//#region node_modules/lucide-react/dist/esm/Icon.mjs
/**
* @license lucide-react v1.46.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Icon = (0, import_react.forwardRef)(({ color, size, width, height, strokeWidth, absoluteStrokeWidth, nonScalingStroke, className = "", children, iconNode = [], icon = {
	node: iconNode,
	aliases: [],
	size: 24
}, ...rest }, ref) => {
	const { size: contextSize = 24, strokeWidth: contextStrokeWidth = 2, absoluteStrokeWidth: contextAbsoluteStrokeWidth = false, nonScalingStroke: contextNonScalingStroke = false, color: contextColor = "currentColor", className: contextClass = "" } = useLucideContext() ?? {};
	const hasAccessibleProp = Boolean(children) || hasA11yProp(rest);
	const [name, svgAttributes, builtIconNode = []] = buildLucideIconForReact(icon, {
		color: color ?? contextColor,
		width: width ?? size ?? contextSize,
		height: height ?? size ?? contextSize,
		strokeWidth: strokeWidth ?? contextStrokeWidth,
		absoluteStrokeWidth: absoluteStrokeWidth ?? contextAbsoluteStrokeWidth,
		nonScalingStroke: nonScalingStroke ?? contextNonScalingStroke,
		className: mergeClasses(contextClass, className),
		hasA11yProp: hasAccessibleProp,
		attributes: rest
	});
	return (0, import_react.createElement)(name, {
		ref,
		...svgAttributes
	}, [...builtIconNode.map(([tag, attrs]) => (0, import_react.createElement)(tag, attrs)), ...Array.isArray(children) ? children : [children]]);
});
//#endregion
//#region node_modules/lucide-react/dist/esm/createLucideIcon.mjs
/**
* @license lucide-react v1.46.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
function createLucideIcon(iconDataOrName, iconNode = [], aliases = []) {
	const iconData = typeof iconDataOrName === "string" ? toLucideIconData(iconDataOrName, iconNode, aliases) : iconDataOrName;
	const Component = (0, import_react.forwardRef)(({ className, ...props }, ref) => (0, import_react.createElement)(Icon, {
		ref,
		icon: iconData,
		className,
		...props
	}));
	if (iconData.name) Component.displayName = toPascalCase(iconData.name);
	return Component;
}
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/arrow-down.mjs
/**
* @license lucide-react v1.46.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var __iconData$24 = {
	name: "arrow-down",
	size: 24,
	node: [["path", {
		d: "M12 5v14",
		key: "s699le"
	}], ["path", {
		d: "m19 12-7 7-7-7",
		key: "1idqje"
	}]]
};
__iconData$24.node;
var ArrowDown = createLucideIcon(__iconData$24);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/arrow-up-right.mjs
/**
* @license lucide-react v1.46.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var __iconData$23 = {
	name: "arrow-up-right",
	size: 24,
	node: [["path", {
		d: "M7 7h10v10",
		key: "1tivn9"
	}], ["path", {
		d: "M7 17 17 7",
		key: "1vkiza"
	}]]
};
__iconData$23.node;
var ArrowUpRight = createLucideIcon(__iconData$23);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/pause.mjs
/**
* @license lucide-react v1.46.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var __iconData$22 = {
	name: "pause",
	size: 24,
	node: [["rect", {
		x: "14",
		y: "3",
		width: "5",
		height: "18",
		rx: "1",
		key: "kaeet6"
	}], ["rect", {
		x: "5",
		y: "3",
		width: "5",
		height: "18",
		rx: "1",
		key: "1wsw3u"
	}]]
};
__iconData$22.node;
var Pause = createLucideIcon(__iconData$22);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/play.mjs
/**
* @license lucide-react v1.46.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var __iconData$21 = {
	name: "play",
	size: 24,
	node: [["path", {
		d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
		key: "10ikf1"
	}]]
};
__iconData$21.node;
var Play = createLucideIcon(__iconData$21);
//#endregion
//#region node_modules/clsx/dist/clsx.mjs
function r(e) {
	var t, f, n = "";
	if ("string" == typeof e || "number" == typeof e) n += e;
	else if ("object" == typeof e) if (Array.isArray(e)) {
		var o = e.length;
		for (t = 0; t < o; t++) e[t] && (f = r(e[t])) && (n && (n += " "), n += f);
	} else for (f in e) e[f] && (n && (n += " "), n += f);
	return n;
}
function clsx() {
	for (var e, t, f = 0, n = "", o = arguments.length; f < o; f++) (e = arguments[f]) && (t = r(e)) && (n && (n += " "), n += t);
	return n;
}
//#endregion
//#region node_modules/tailwind-merge/dist/bundle-mjs.mjs
/**
* Concatenates two arrays faster than the array spread operator.
*/
var concatArrays = (array1, array2) => {
	const combinedArray = new Array(array1.length + array2.length);
	for (let i = 0; i < array1.length; i++) combinedArray[i] = array1[i];
	for (let i = 0; i < array2.length; i++) combinedArray[array1.length + i] = array2[i];
	return combinedArray;
};
var createClassValidatorObject = (classGroupId, validator) => ({
	classGroupId,
	validator
});
var createClassPartObject = (nextPart = /* @__PURE__ */ new Map(), validators = null, classGroupId) => ({
	nextPart,
	validators,
	classGroupId
});
var CLASS_PART_SEPARATOR = "-";
var EMPTY_CONFLICTS = [];
var ARBITRARY_PROPERTY_PREFIX = "arbitrary..";
var createClassGroupUtils = (config) => {
	const classMap = createClassMap(config);
	const { conflictingClassGroups, conflictingClassGroupModifiers } = config;
	const getClassGroupId = (className) => {
		if (className.startsWith("[") && className.endsWith("]")) return getGroupIdForArbitraryProperty(className);
		const classParts = className.split(CLASS_PART_SEPARATOR);
		return getGroupRecursive(classParts, classParts[0] === "" && classParts.length > 1 ? 1 : 0, classMap);
	};
	const getConflictingClassGroupIds = (classGroupId, hasPostfixModifier) => {
		if (hasPostfixModifier) {
			const modifierConflicts = conflictingClassGroupModifiers[classGroupId];
			const baseConflicts = conflictingClassGroups[classGroupId];
			if (modifierConflicts) {
				if (baseConflicts) return concatArrays(baseConflicts, modifierConflicts);
				return modifierConflicts;
			}
			return baseConflicts || EMPTY_CONFLICTS;
		}
		return conflictingClassGroups[classGroupId] || EMPTY_CONFLICTS;
	};
	return {
		getClassGroupId,
		getConflictingClassGroupIds
	};
};
var getGroupRecursive = (classParts, startIndex, classPartObject) => {
	if (classParts.length - startIndex === 0) return classPartObject.classGroupId;
	const currentClassPart = classParts[startIndex];
	const nextClassPartObject = classPartObject.nextPart.get(currentClassPart);
	if (nextClassPartObject) {
		const result = getGroupRecursive(classParts, startIndex + 1, nextClassPartObject);
		if (result) return result;
	}
	const validators = classPartObject.validators;
	if (validators === null) return;
	const classRest = startIndex === 0 ? classParts.join(CLASS_PART_SEPARATOR) : classParts.slice(startIndex).join(CLASS_PART_SEPARATOR);
	const validatorsLength = validators.length;
	for (let i = 0; i < validatorsLength; i++) {
		const validatorObj = validators[i];
		if (validatorObj.validator(classRest)) return validatorObj.classGroupId;
	}
};
/**
* Get the class group ID for an arbitrary property.
*
* @param className - The class name to get the group ID for. Is expected to be string starting with `[` and ending with `]`.
*/
var getGroupIdForArbitraryProperty = (className) => className.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
	const content = className.slice(1, -1);
	const colonIndex = content.indexOf(":");
	const property = content.slice(0, colonIndex);
	return property ? ARBITRARY_PROPERTY_PREFIX + property : void 0;
})();
/**
* Exported for testing only
*/
var createClassMap = (config) => {
	const { theme, classGroups } = config;
	return processClassGroups(classGroups, theme);
};
var processClassGroups = (classGroups, theme) => {
	const classMap = createClassPartObject();
	for (const classGroupId in classGroups) {
		const group = classGroups[classGroupId];
		processClassesRecursively(group, classMap, classGroupId, theme);
	}
	return classMap;
};
var processClassesRecursively = (classGroup, classPartObject, classGroupId, theme) => {
	const len = classGroup.length;
	for (let i = 0; i < len; i++) {
		const classDefinition = classGroup[i];
		processClassDefinition(classDefinition, classPartObject, classGroupId, theme);
	}
};
var processClassDefinition = (classDefinition, classPartObject, classGroupId, theme) => {
	if (typeof classDefinition === "string") {
		processStringDefinition(classDefinition, classPartObject, classGroupId);
		return;
	}
	if (typeof classDefinition === "function") {
		processFunctionDefinition(classDefinition, classPartObject, classGroupId, theme);
		return;
	}
	processObjectDefinition(classDefinition, classPartObject, classGroupId, theme);
};
var processStringDefinition = (classDefinition, classPartObject, classGroupId) => {
	const classPartObjectToEdit = classDefinition === "" ? classPartObject : getPart(classPartObject, classDefinition);
	classPartObjectToEdit.classGroupId = classGroupId;
};
var processFunctionDefinition = (classDefinition, classPartObject, classGroupId, theme) => {
	if (isThemeGetter(classDefinition)) {
		processClassesRecursively(classDefinition(theme), classPartObject, classGroupId, theme);
		return;
	}
	if (classPartObject.validators === null) classPartObject.validators = [];
	classPartObject.validators.push(createClassValidatorObject(classGroupId, classDefinition));
};
var processObjectDefinition = (classDefinition, classPartObject, classGroupId, theme) => {
	const entries = Object.entries(classDefinition);
	const len = entries.length;
	for (let i = 0; i < len; i++) {
		const [key, value] = entries[i];
		processClassesRecursively(value, getPart(classPartObject, key), classGroupId, theme);
	}
};
var getPart = (classPartObject, path) => {
	let current = classPartObject;
	const parts = path.split(CLASS_PART_SEPARATOR);
	const len = parts.length;
	for (let i = 0; i < len; i++) {
		const part = parts[i];
		let next = current.nextPart.get(part);
		if (!next) {
			next = createClassPartObject();
			current.nextPart.set(part, next);
		}
		current = next;
	}
	return current;
};
var isThemeGetter = (func) => "isThemeGetter" in func && func.isThemeGetter === true;
var createLruCache = (maxCacheSize) => {
	if (maxCacheSize < 1) return {
		get: () => void 0,
		set: () => {}
	};
	let cacheSize = 0;
	let cache = Object.create(null);
	let previousCache = Object.create(null);
	const update = (key, value) => {
		cache[key] = value;
		cacheSize++;
		if (cacheSize > maxCacheSize) {
			cacheSize = 0;
			previousCache = cache;
			cache = Object.create(null);
		}
	};
	return {
		get(key) {
			let value = cache[key];
			if (value !== void 0) return value;
			if ((value = previousCache[key]) !== void 0) {
				update(key, value);
				return value;
			}
		},
		set(key, value) {
			if (key in cache) cache[key] = value;
			else update(key, value);
		}
	};
};
var IMPORTANT_MODIFIER = "!";
var MODIFIER_SEPARATOR = ":";
var EMPTY_MODIFIERS = [];
var createResultObject = (modifiers, hasImportantModifier, baseClassName, maybePostfixModifierPosition, isExternal) => ({
	modifiers,
	hasImportantModifier,
	baseClassName,
	maybePostfixModifierPosition,
	isExternal
});
var createParseClassName = (config) => {
	const { prefix, experimentalParseClassName } = config;
	/**
	* Parse class name into parts.
	*
	* Inspired by `splitAtTopLevelOnly` used in Tailwind CSS
	* @see https://github.com/tailwindlabs/tailwindcss/blob/v3.2.2/src/util/splitAtTopLevelOnly.js
	*/
	let parseClassName = (className) => {
		const modifiers = [];
		let bracketDepth = 0;
		let parenDepth = 0;
		let modifierStart = 0;
		let postfixModifierPosition;
		const len = className.length;
		for (let index = 0; index < len; index++) {
			const currentCharacter = className[index];
			if (bracketDepth === 0 && parenDepth === 0) {
				if (currentCharacter === MODIFIER_SEPARATOR) {
					modifiers.push(className.slice(modifierStart, index));
					modifierStart = index + 1;
					continue;
				}
				if (currentCharacter === "/") {
					postfixModifierPosition = index;
					continue;
				}
			}
			if (currentCharacter === "[") bracketDepth++;
			else if (currentCharacter === "]") bracketDepth--;
			else if (currentCharacter === "(") parenDepth++;
			else if (currentCharacter === ")") parenDepth--;
		}
		const baseClassNameWithImportantModifier = modifiers.length === 0 ? className : className.slice(modifierStart);
		let baseClassName = baseClassNameWithImportantModifier;
		let hasImportantModifier = false;
		if (baseClassNameWithImportantModifier.endsWith(IMPORTANT_MODIFIER)) {
			baseClassName = baseClassNameWithImportantModifier.slice(0, -1);
			hasImportantModifier = true;
		} else if (baseClassNameWithImportantModifier.startsWith(IMPORTANT_MODIFIER)) {
			baseClassName = baseClassNameWithImportantModifier.slice(1);
			hasImportantModifier = true;
		}
		const maybePostfixModifierPosition = postfixModifierPosition && postfixModifierPosition > modifierStart ? postfixModifierPosition - modifierStart : void 0;
		return createResultObject(modifiers, hasImportantModifier, baseClassName, maybePostfixModifierPosition);
	};
	if (prefix) {
		const fullPrefix = prefix + MODIFIER_SEPARATOR;
		const parseClassNameOriginal = parseClassName;
		parseClassName = (className) => className.startsWith(fullPrefix) ? parseClassNameOriginal(className.slice(fullPrefix.length)) : createResultObject(EMPTY_MODIFIERS, false, className, void 0, true);
	}
	if (experimentalParseClassName) {
		const parseClassNameOriginal = parseClassName;
		parseClassName = (className) => experimentalParseClassName({
			className,
			parseClassName: parseClassNameOriginal
		});
	}
	return parseClassName;
};
/**
* Sorts modifiers according to following schema:
* - Predefined modifiers are sorted alphabetically
* - When an arbitrary variant appears, it must be preserved which modifiers are before and after it
*/
var createSortModifiers = (config) => {
	const modifierWeights = /* @__PURE__ */ new Map();
	config.orderSensitiveModifiers.forEach((mod, index) => {
		modifierWeights.set(mod, 1e6 + index);
	});
	return (modifiers) => {
		const result = [];
		let currentSegment = [];
		for (let i = 0; i < modifiers.length; i++) {
			const modifier = modifiers[i];
			const isArbitrary = modifier[0] === "[";
			const isOrderSensitive = modifierWeights.has(modifier);
			if (isArbitrary || isOrderSensitive) {
				if (currentSegment.length > 0) {
					currentSegment.sort();
					result.push(...currentSegment);
					currentSegment = [];
				}
				result.push(modifier);
			} else currentSegment.push(modifier);
		}
		if (currentSegment.length > 0) {
			currentSegment.sort();
			result.push(...currentSegment);
		}
		return result;
	};
};
var createConfigUtils = (config) => ({
	cache: createLruCache(config.cacheSize),
	parseClassName: createParseClassName(config),
	sortModifiers: createSortModifiers(config),
	postfixLookupClassGroupIds: createPostfixLookupClassGroupIds(config),
	...createClassGroupUtils(config)
});
var createPostfixLookupClassGroupIds = (config) => {
	const lookup = Object.create(null);
	const classGroupIds = config.postfixLookupClassGroups;
	if (classGroupIds) for (let i = 0; i < classGroupIds.length; i++) lookup[classGroupIds[i]] = true;
	return lookup;
};
var SPLIT_CLASSES_REGEX = /\s+/;
var mergeClassList = (classList, configUtils) => {
	const { parseClassName, getClassGroupId, getConflictingClassGroupIds, sortModifiers, postfixLookupClassGroupIds } = configUtils;
	/**
	* Set of classGroupIds in following format:
	* `{importantModifier}{variantModifiers}{classGroupId}`
	* @example 'float'
	* @example 'hover:focus:bg-color'
	* @example 'md:!pr'
	*/
	const classGroupsInConflict = [];
	const classNames = classList.trim().split(SPLIT_CLASSES_REGEX);
	let result = "";
	for (let index = classNames.length - 1; index >= 0; index -= 1) {
		const originalClassName = classNames[index];
		const { isExternal, modifiers, hasImportantModifier, baseClassName, maybePostfixModifierPosition } = parseClassName(originalClassName);
		if (isExternal) {
			result = originalClassName + (result.length > 0 ? " " + result : result);
			continue;
		}
		let hasPostfixModifier = !!maybePostfixModifierPosition;
		let classGroupId;
		if (hasPostfixModifier) {
			classGroupId = getClassGroupId(baseClassName.substring(0, maybePostfixModifierPosition));
			const classGroupIdWithPostfix = classGroupId && postfixLookupClassGroupIds[classGroupId] ? getClassGroupId(baseClassName) : void 0;
			if (classGroupIdWithPostfix && classGroupIdWithPostfix !== classGroupId) {
				classGroupId = classGroupIdWithPostfix;
				hasPostfixModifier = false;
			}
		} else classGroupId = getClassGroupId(baseClassName);
		if (!classGroupId) {
			if (!hasPostfixModifier) {
				result = originalClassName + (result.length > 0 ? " " + result : result);
				continue;
			}
			classGroupId = getClassGroupId(baseClassName);
			if (!classGroupId) {
				result = originalClassName + (result.length > 0 ? " " + result : result);
				continue;
			}
			hasPostfixModifier = false;
		}
		const variantModifier = modifiers.length === 0 ? "" : modifiers.length === 1 ? modifiers[0] : sortModifiers(modifiers).join(":");
		const modifierId = hasImportantModifier ? variantModifier + IMPORTANT_MODIFIER : variantModifier;
		const classId = modifierId + classGroupId;
		if (classGroupsInConflict.indexOf(classId) > -1) continue;
		classGroupsInConflict.push(classId);
		const conflictGroups = getConflictingClassGroupIds(classGroupId, hasPostfixModifier);
		for (let i = 0; i < conflictGroups.length; ++i) {
			const group = conflictGroups[i];
			classGroupsInConflict.push(modifierId + group);
		}
		result = originalClassName + (result.length > 0 ? " " + result : result);
	}
	return result;
};
/**
* The code in this file is copied from https://github.com/lukeed/clsx and modified to suit the needs of tailwind-merge better.
*
* Specifically:
* - Runtime code from https://github.com/lukeed/clsx/blob/v1.2.1/src/index.js
* - TypeScript types from https://github.com/lukeed/clsx/blob/v1.2.1/clsx.d.ts
*
* Original code has MIT license: Copyright (c) Luke Edwards <luke.edwards05@gmail.com> (lukeed.com)
*/
var twJoin = (...classLists) => {
	let index = 0;
	let argument;
	let resolvedValue;
	let string = "";
	while (index < classLists.length) if (argument = classLists[index++]) {
		if (resolvedValue = toValue(argument)) {
			string && (string += " ");
			string += resolvedValue;
		}
	}
	return string;
};
var toValue = (mix) => {
	if (typeof mix === "string") return mix;
	let resolvedValue;
	let string = "";
	for (let k = 0; k < mix.length; k++) if (mix[k]) {
		if (resolvedValue = toValue(mix[k])) {
			string && (string += " ");
			string += resolvedValue;
		}
	}
	return string;
};
var createTailwindMerge = (createConfigFirst, ...createConfigRest) => {
	let configUtils;
	let cacheGet;
	let cacheSet;
	let functionToCall;
	const initTailwindMerge = (classList) => {
		configUtils = createConfigUtils(createConfigRest.reduce((previousConfig, createConfigCurrent) => createConfigCurrent(previousConfig), createConfigFirst()));
		cacheGet = configUtils.cache.get;
		cacheSet = configUtils.cache.set;
		functionToCall = tailwindMerge;
		return tailwindMerge(classList);
	};
	const tailwindMerge = (classList) => {
		const cachedResult = cacheGet(classList);
		if (cachedResult) return cachedResult;
		const result = mergeClassList(classList, configUtils);
		cacheSet(classList, result);
		return result;
	};
	functionToCall = initTailwindMerge;
	return (...args) => functionToCall(twJoin(...args));
};
var fallbackThemeArr = [];
var fromTheme = (key) => {
	const themeGetter = (theme) => theme[key] || fallbackThemeArr;
	themeGetter.isThemeGetter = true;
	themeGetter.themeKey = key;
	return themeGetter;
};
var arbitraryValueRegex = /^\[(?:(\w[\w-]*):)?(.+)\]$/i;
var arbitraryVariableRegex = /^\((?:(\w[\w-]*):)?(.+)\)$/i;
var fractionRegex = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/;
var tshirtUnitRegex = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/;
var lengthUnitRegex = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/;
var colorFunctionRegex = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark)\(.+\)$/;
var shadowRegex = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/;
var imageRegex = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/;
var isFraction = (value) => fractionRegex.test(value);
var isNumber = (value) => !!value && !Number.isNaN(Number(value));
var isInteger = (value) => !!value && Number.isInteger(Number(value));
var isPercent = (value) => value.endsWith("%") && isNumber(value.slice(0, -1));
var isTshirtSize = (value) => tshirtUnitRegex.test(value);
var isAny = () => true;
var isLengthOnly = (value) => lengthUnitRegex.test(value) && !colorFunctionRegex.test(value);
var isNever = () => false;
var isShadow = (value) => shadowRegex.test(value);
var isImage = (value) => imageRegex.test(value);
var isAnyNonArbitrary = (value) => !isArbitraryValue(value) && !isArbitraryVariable(value);
var isNamedContainerQuery = (value) => value.startsWith("@container") && (value[10] === "/" && value[11] !== void 0 || value[11] === "s" && value[16] !== void 0 && value.startsWith("-size/", 10) || value[11] === "n" && value[18] !== void 0 && value.startsWith("-normal/", 10));
var isArbitrarySize = (value) => getIsArbitraryValue(value, isLabelSize, isNever);
var isArbitraryValue = (value) => arbitraryValueRegex.test(value);
var isArbitraryLength = (value) => getIsArbitraryValue(value, isLabelLength, isLengthOnly);
var isArbitraryNumber = (value) => getIsArbitraryValue(value, isLabelNumber, isNumber);
var isArbitraryWeight = (value) => getIsArbitraryValue(value, isLabelWeight, isAny);
var isArbitraryFamilyName = (value) => getIsArbitraryValue(value, isLabelFamilyName, isNever);
var isArbitraryPosition = (value) => getIsArbitraryValue(value, isLabelPosition, isNever);
var isArbitraryImage = (value) => getIsArbitraryValue(value, isLabelImage, isImage);
var isArbitraryShadow = (value) => getIsArbitraryValue(value, isLabelShadow, isShadow);
var isArbitraryVariable = (value) => arbitraryVariableRegex.test(value);
var isArbitraryVariableLength = (value) => getIsArbitraryVariable(value, isLabelLength);
var isArbitraryVariableFamilyName = (value) => getIsArbitraryVariable(value, isLabelFamilyName);
var isArbitraryVariablePosition = (value) => getIsArbitraryVariable(value, isLabelPosition);
var isArbitraryVariableSize = (value) => getIsArbitraryVariable(value, isLabelSize);
var isArbitraryVariableImage = (value) => getIsArbitraryVariable(value, isLabelImage);
var isArbitraryVariableShadow = (value) => getIsArbitraryVariable(value, isLabelShadow, true);
var isArbitraryVariableWeight = (value) => getIsArbitraryVariable(value, isLabelWeight, true);
var getIsArbitraryValue = (value, testLabel, testValue) => {
	const result = arbitraryValueRegex.exec(value);
	if (result) {
		if (result[1]) return testLabel(result[1]);
		return testValue(result[2]);
	}
	return false;
};
var getIsArbitraryVariable = (value, testLabel, shouldMatchNoLabel = false) => {
	const result = arbitraryVariableRegex.exec(value);
	if (result) {
		if (result[1]) return testLabel(result[1]);
		return shouldMatchNoLabel;
	}
	return false;
};
var isLabelPosition = (label) => label === "position" || label === "percentage";
var isLabelImage = (label) => label === "image" || label === "url";
var isLabelSize = (label) => label === "length" || label === "size" || label === "bg-size";
var isLabelLength = (label) => label === "length";
var isLabelNumber = (label) => label === "number";
var isLabelFamilyName = (label) => label === "family-name";
var isLabelWeight = (label) => label === "number" || label === "weight";
var isLabelShadow = (label) => label === "shadow";
var getDefaultConfig = () => {
	/**
	* Theme getters for theme variable namespaces
	* @see https://tailwindcss.com/docs/theme#theme-variable-namespaces
	*/
	const themeColor = fromTheme("color");
	const themeFont = fromTheme("font");
	const themeText = fromTheme("text");
	const themeFontWeight = fromTheme("font-weight");
	const themeTracking = fromTheme("tracking");
	const themeLeading = fromTheme("leading");
	const themeBreakpoint = fromTheme("breakpoint");
	const themeContainer = fromTheme("container");
	const themeSpacing = fromTheme("spacing");
	const themeRadius = fromTheme("radius");
	const themeShadow = fromTheme("shadow");
	const themeInsetShadow = fromTheme("inset-shadow");
	const themeTextShadow = fromTheme("text-shadow");
	const themeDropShadow = fromTheme("drop-shadow");
	const themeBlur = fromTheme("blur");
	const themePerspective = fromTheme("perspective");
	const themeAspect = fromTheme("aspect");
	const themeEase = fromTheme("ease");
	const themeAnimate = fromTheme("animate");
	/**
	* Helpers to avoid repeating the same scales
	*
	* We use functions that create a new array every time they're called instead of static arrays.
	* This ensures that users who modify any scale by mutating the array (e.g. with `array.push(element)`) don't accidentally mutate arrays in other parts of the config.
	*/
	const scaleBreak = () => [
		"auto",
		"avoid",
		"all",
		"avoid-page",
		"page",
		"left",
		"right",
		"column"
	];
	const scalePosition = () => [
		"center",
		"top",
		"bottom",
		"left",
		"right",
		"top-left",
		"left-top",
		"top-right",
		"right-top",
		"bottom-right",
		"right-bottom",
		"bottom-left",
		"left-bottom"
	];
	const scalePositionWithArbitrary = () => [
		...scalePosition(),
		isArbitraryVariable,
		isArbitraryValue
	];
	const scaleOverflow = () => [
		"auto",
		"hidden",
		"clip",
		"visible",
		"scroll"
	];
	const scaleOverscroll = () => [
		"auto",
		"contain",
		"none"
	];
	const scaleUnambiguousSpacing = () => [
		isArbitraryVariable,
		isArbitraryValue,
		themeSpacing
	];
	const scaleInset = () => [
		isFraction,
		"full",
		"auto",
		...scaleUnambiguousSpacing()
	];
	const scaleGridTemplateColsRows = () => [
		isInteger,
		"none",
		"subgrid",
		isArbitraryVariable,
		isArbitraryValue
	];
	const scaleGridColRowStartAndEnd = () => [
		"auto",
		{ span: [
			"full",
			isInteger,
			isArbitraryVariable,
			isArbitraryValue
		] },
		isInteger,
		isArbitraryVariable,
		isArbitraryValue
	];
	const scaleGridColRowStartOrEnd = () => [
		isInteger,
		"auto",
		isArbitraryVariable,
		isArbitraryValue
	];
	const scaleGridAutoColsRows = () => [
		"auto",
		"min",
		"max",
		"fr",
		isArbitraryVariable,
		isArbitraryValue
	];
	const scaleAlignPrimaryAxis = () => [
		"start",
		"end",
		"center",
		"between",
		"around",
		"evenly",
		"stretch",
		"baseline",
		"center-safe",
		"end-safe"
	];
	const scaleAlignSecondaryAxis = () => [
		"start",
		"end",
		"center",
		"stretch",
		"center-safe",
		"end-safe"
	];
	const scaleMargin = () => ["auto", ...scaleUnambiguousSpacing()];
	const scaleSizing = () => [
		isFraction,
		"auto",
		"full",
		"dvw",
		"dvh",
		"lvw",
		"lvh",
		"svw",
		"svh",
		"min",
		"max",
		"fit",
		...scaleUnambiguousSpacing()
	];
	const scaleSizingInline = () => [
		themeContainer,
		isFraction,
		"screen",
		"full",
		"dvw",
		"lvw",
		"svw",
		"min",
		"max",
		"fit",
		...scaleUnambiguousSpacing()
	];
	const scaleSizingBlock = () => [
		isFraction,
		"screen",
		"full",
		"lh",
		"dvh",
		"lvh",
		"svh",
		"min",
		"max",
		"fit",
		...scaleUnambiguousSpacing()
	];
	const scaleColor = () => [
		themeColor,
		isArbitraryVariable,
		isArbitraryValue
	];
	const scaleBgPosition = () => [
		...scalePosition(),
		isArbitraryVariablePosition,
		isArbitraryPosition,
		{ position: [isArbitraryVariable, isArbitraryValue] }
	];
	const scaleBgRepeat = () => ["no-repeat", { repeat: [
		"",
		"x",
		"y",
		"space",
		"round"
	] }];
	const scaleBgSize = () => [
		"auto",
		"cover",
		"contain",
		isArbitraryVariableSize,
		isArbitrarySize,
		{ size: [isArbitraryVariable, isArbitraryValue] }
	];
	const scaleGradientStopPosition = () => [
		isPercent,
		isArbitraryVariableLength,
		isArbitraryLength
	];
	const scaleRadius = () => [
		"",
		"none",
		"full",
		themeRadius,
		isArbitraryVariable,
		isArbitraryValue
	];
	const scaleBorderWidth = () => [
		"",
		isNumber,
		isArbitraryVariableLength,
		isArbitraryLength
	];
	const scaleLineStyle = () => [
		"solid",
		"dashed",
		"dotted",
		"double"
	];
	const scaleBlendMode = () => [
		"normal",
		"multiply",
		"screen",
		"overlay",
		"darken",
		"lighten",
		"color-dodge",
		"color-burn",
		"hard-light",
		"soft-light",
		"difference",
		"exclusion",
		"hue",
		"saturation",
		"color",
		"luminosity"
	];
	const scaleMaskImagePosition = () => [
		isNumber,
		isPercent,
		isArbitraryVariablePosition,
		isArbitraryPosition
	];
	const scaleBlur = () => [
		"",
		"none",
		themeBlur,
		isArbitraryVariable,
		isArbitraryValue
	];
	const scaleRotate = () => [
		"none",
		isNumber,
		isArbitraryVariable,
		isArbitraryValue
	];
	const scaleScale = () => [
		"none",
		isNumber,
		isArbitraryVariable,
		isArbitraryValue
	];
	const scaleSkew = () => [
		isNumber,
		isArbitraryVariable,
		isArbitraryValue
	];
	const scaleTranslate = () => [
		isFraction,
		"full",
		...scaleUnambiguousSpacing()
	];
	return {
		cacheSize: 500,
		theme: {
			animate: [
				"spin",
				"ping",
				"pulse",
				"bounce"
			],
			aspect: ["video"],
			blur: [isTshirtSize],
			breakpoint: [isTshirtSize],
			color: [isAny],
			container: [isTshirtSize],
			"drop-shadow": [isTshirtSize],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [isAnyNonArbitrary],
			"font-weight": [
				"thin",
				"extralight",
				"light",
				"normal",
				"medium",
				"semibold",
				"bold",
				"extrabold",
				"black"
			],
			"inset-shadow": [isTshirtSize],
			leading: [
				"none",
				"tight",
				"snug",
				"normal",
				"relaxed",
				"loose"
			],
			perspective: [
				"dramatic",
				"near",
				"normal",
				"midrange",
				"distant",
				"none"
			],
			radius: [isTshirtSize],
			shadow: [isTshirtSize],
			spacing: ["px", isNumber],
			text: [isTshirtSize],
			"text-shadow": [isTshirtSize],
			tracking: [
				"tighter",
				"tight",
				"normal",
				"wide",
				"wider",
				"widest"
			]
		},
		classGroups: {
			/**
			* Aspect Ratio
			* @see https://tailwindcss.com/docs/aspect-ratio
			*/
			aspect: [{ aspect: [
				"auto",
				"square",
				isFraction,
				isArbitraryValue,
				isArbitraryVariable,
				themeAspect
			] }],
			/**
			* Container
			* @see https://tailwindcss.com/docs/container
			* @deprecated since Tailwind CSS v4.0.0
			*/
			container: ["container"],
			/**
			* Container Type
			* @see https://tailwindcss.com/docs/responsive-design#container-queries
			*/
			"container-type": [{ "@container": [
				"",
				"normal",
				"size",
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Container Name
			* @see https://tailwindcss.com/docs/responsive-design#named-containers
			*/
			"container-named": [isNamedContainerQuery],
			/**
			* Columns
			* @see https://tailwindcss.com/docs/columns
			*/
			columns: [{ columns: [
				isNumber,
				"auto",
				isArbitraryValue,
				isArbitraryVariable,
				themeContainer
			] }],
			/**
			* Break After
			* @see https://tailwindcss.com/docs/break-after
			*/
			"break-after": [{ "break-after": scaleBreak() }],
			/**
			* Break Before
			* @see https://tailwindcss.com/docs/break-before
			*/
			"break-before": [{ "break-before": scaleBreak() }],
			/**
			* Break Inside
			* @see https://tailwindcss.com/docs/break-inside
			*/
			"break-inside": [{ "break-inside": [
				"auto",
				"avoid",
				"avoid-page",
				"avoid-column"
			] }],
			/**
			* Box Decoration Break
			* @see https://tailwindcss.com/docs/box-decoration-break
			*/
			"box-decoration": [{ "box-decoration": ["slice", "clone"] }],
			/**
			* Box Sizing
			* @see https://tailwindcss.com/docs/box-sizing
			*/
			box: [{ box: ["border", "content"] }],
			/**
			* Display
			* @see https://tailwindcss.com/docs/display
			*/
			display: [
				"block",
				"inline-block",
				"inline",
				"flex",
				"inline-flex",
				"table",
				"inline-table",
				"table-caption",
				"table-cell",
				"table-column",
				"table-column-group",
				"table-footer-group",
				"table-header-group",
				"table-row-group",
				"table-row",
				"flow-root",
				"grid",
				"inline-grid",
				"contents",
				"list-item",
				"hidden"
			],
			/**
			* Screen Reader Only
			* @see https://tailwindcss.com/docs/display#screen-reader-only
			*/
			sr: ["sr-only", "not-sr-only"],
			/**
			* Floats
			* @see https://tailwindcss.com/docs/float
			*/
			float: [{ float: [
				"right",
				"left",
				"none",
				"start",
				"end"
			] }],
			/**
			* Clear
			* @see https://tailwindcss.com/docs/clear
			*/
			clear: [{ clear: [
				"left",
				"right",
				"both",
				"none",
				"start",
				"end"
			] }],
			/**
			* Isolation
			* @see https://tailwindcss.com/docs/isolation
			*/
			isolation: ["isolate", "isolation-auto"],
			/**
			* Object Fit
			* @see https://tailwindcss.com/docs/object-fit
			*/
			"object-fit": [{ object: [
				"contain",
				"cover",
				"fill",
				"none",
				"scale-down"
			] }],
			/**
			* Object Position
			* @see https://tailwindcss.com/docs/object-position
			*/
			"object-position": [{ object: scalePositionWithArbitrary() }],
			/**
			* Overflow
			* @see https://tailwindcss.com/docs/overflow
			*/
			overflow: [{ overflow: scaleOverflow() }],
			/**
			* Overflow X
			* @see https://tailwindcss.com/docs/overflow
			*/
			"overflow-x": [{ "overflow-x": scaleOverflow() }],
			/**
			* Overflow Y
			* @see https://tailwindcss.com/docs/overflow
			*/
			"overflow-y": [{ "overflow-y": scaleOverflow() }],
			/**
			* Overscroll Behavior
			* @see https://tailwindcss.com/docs/overscroll-behavior
			*/
			overscroll: [{ overscroll: scaleOverscroll() }],
			/**
			* Overscroll Behavior X
			* @see https://tailwindcss.com/docs/overscroll-behavior
			*/
			"overscroll-x": [{ "overscroll-x": scaleOverscroll() }],
			/**
			* Overscroll Behavior Y
			* @see https://tailwindcss.com/docs/overscroll-behavior
			*/
			"overscroll-y": [{ "overscroll-y": scaleOverscroll() }],
			/**
			* Position
			* @see https://tailwindcss.com/docs/position
			*/
			position: [
				"static",
				"fixed",
				"absolute",
				"relative",
				"sticky"
			],
			/**
			* Inset
			* @see https://tailwindcss.com/docs/top-right-bottom-left
			*/
			inset: [{ inset: scaleInset() }],
			/**
			* Inset Inline
			* @see https://tailwindcss.com/docs/top-right-bottom-left
			*/
			"inset-x": [{ "inset-x": scaleInset() }],
			/**
			* Inset Block
			* @see https://tailwindcss.com/docs/top-right-bottom-left
			*/
			"inset-y": [{ "inset-y": scaleInset() }],
			/**
			* Inset Inline Start
			* @see https://tailwindcss.com/docs/top-right-bottom-left
			* @todo class group will be renamed to `inset-s` in next major release
			*/
			start: [{
				"inset-s": scaleInset(),
				/**
				* @deprecated since Tailwind CSS v4.2.0 in favor of `inset-s-*` utilities.
				* @see https://github.com/tailwindlabs/tailwindcss/pull/19613
				*/
				start: scaleInset()
			}],
			/**
			* Inset Inline End
			* @see https://tailwindcss.com/docs/top-right-bottom-left
			* @todo class group will be renamed to `inset-e` in next major release
			*/
			end: [{
				"inset-e": scaleInset(),
				/**
				* @deprecated since Tailwind CSS v4.2.0 in favor of `inset-e-*` utilities.
				* @see https://github.com/tailwindlabs/tailwindcss/pull/19613
				*/
				end: scaleInset()
			}],
			/**
			* Inset Block Start
			* @see https://tailwindcss.com/docs/top-right-bottom-left
			*/
			"inset-bs": [{ "inset-bs": scaleInset() }],
			/**
			* Inset Block End
			* @see https://tailwindcss.com/docs/top-right-bottom-left
			*/
			"inset-be": [{ "inset-be": scaleInset() }],
			/**
			* Top
			* @see https://tailwindcss.com/docs/top-right-bottom-left
			*/
			top: [{ top: scaleInset() }],
			/**
			* Right
			* @see https://tailwindcss.com/docs/top-right-bottom-left
			*/
			right: [{ right: scaleInset() }],
			/**
			* Bottom
			* @see https://tailwindcss.com/docs/top-right-bottom-left
			*/
			bottom: [{ bottom: scaleInset() }],
			/**
			* Left
			* @see https://tailwindcss.com/docs/top-right-bottom-left
			*/
			left: [{ left: scaleInset() }],
			/**
			* Visibility
			* @see https://tailwindcss.com/docs/visibility
			*/
			visibility: [
				"visible",
				"invisible",
				"collapse"
			],
			/**
			* Z-Index
			* @see https://tailwindcss.com/docs/z-index
			*/
			z: [{ z: [
				isInteger,
				"auto",
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Flex Basis
			* @see https://tailwindcss.com/docs/flex-basis
			*/
			basis: [{ basis: [
				isFraction,
				"full",
				"auto",
				themeContainer,
				...scaleUnambiguousSpacing()
			] }],
			/**
			* Flex Direction
			* @see https://tailwindcss.com/docs/flex-direction
			*/
			"flex-direction": [{ flex: [
				"row",
				"row-reverse",
				"col",
				"col-reverse"
			] }],
			/**
			* Flex Wrap
			* @see https://tailwindcss.com/docs/flex-wrap
			*/
			"flex-wrap": [{ flex: [
				"nowrap",
				"wrap",
				"wrap-reverse"
			] }],
			/**
			* Flex
			* @see https://tailwindcss.com/docs/flex
			*/
			flex: [{ flex: [
				isNumber,
				isFraction,
				"auto",
				"initial",
				"none",
				isArbitraryValue
			] }],
			/**
			* Flex Grow
			* @see https://tailwindcss.com/docs/flex-grow
			*/
			grow: [{ grow: [
				"",
				isNumber,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Flex Shrink
			* @see https://tailwindcss.com/docs/flex-shrink
			*/
			shrink: [{ shrink: [
				"",
				isNumber,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Order
			* @see https://tailwindcss.com/docs/order
			*/
			order: [{ order: [
				isInteger,
				"first",
				"last",
				"none",
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Grid Template Columns
			* @see https://tailwindcss.com/docs/grid-template-columns
			*/
			"grid-cols": [{ "grid-cols": scaleGridTemplateColsRows() }],
			/**
			* Grid Column Start / End
			* @see https://tailwindcss.com/docs/grid-column
			*/
			"col-start-end": [{ col: scaleGridColRowStartAndEnd() }],
			/**
			* Grid Column Start
			* @see https://tailwindcss.com/docs/grid-column
			*/
			"col-start": [{ "col-start": scaleGridColRowStartOrEnd() }],
			/**
			* Grid Column End
			* @see https://tailwindcss.com/docs/grid-column
			*/
			"col-end": [{ "col-end": scaleGridColRowStartOrEnd() }],
			/**
			* Grid Template Rows
			* @see https://tailwindcss.com/docs/grid-template-rows
			*/
			"grid-rows": [{ "grid-rows": scaleGridTemplateColsRows() }],
			/**
			* Grid Row Start / End
			* @see https://tailwindcss.com/docs/grid-row
			*/
			"row-start-end": [{ row: scaleGridColRowStartAndEnd() }],
			/**
			* Grid Row Start
			* @see https://tailwindcss.com/docs/grid-row
			*/
			"row-start": [{ "row-start": scaleGridColRowStartOrEnd() }],
			/**
			* Grid Row End
			* @see https://tailwindcss.com/docs/grid-row
			*/
			"row-end": [{ "row-end": scaleGridColRowStartOrEnd() }],
			/**
			* Grid Auto Flow
			* @see https://tailwindcss.com/docs/grid-auto-flow
			*/
			"grid-flow": [{ "grid-flow": [
				"row",
				"col",
				"dense",
				"row-dense",
				"col-dense"
			] }],
			/**
			* Grid Auto Columns
			* @see https://tailwindcss.com/docs/grid-auto-columns
			*/
			"auto-cols": [{ "auto-cols": scaleGridAutoColsRows() }],
			/**
			* Grid Auto Rows
			* @see https://tailwindcss.com/docs/grid-auto-rows
			*/
			"auto-rows": [{ "auto-rows": scaleGridAutoColsRows() }],
			/**
			* Gap
			* @see https://tailwindcss.com/docs/gap
			*/
			gap: [{ gap: scaleUnambiguousSpacing() }],
			/**
			* Gap X
			* @see https://tailwindcss.com/docs/gap
			*/
			"gap-x": [{ "gap-x": scaleUnambiguousSpacing() }],
			/**
			* Gap Y
			* @see https://tailwindcss.com/docs/gap
			*/
			"gap-y": [{ "gap-y": scaleUnambiguousSpacing() }],
			/**
			* Justify Content
			* @see https://tailwindcss.com/docs/justify-content
			*/
			"justify-content": [{ justify: [...scaleAlignPrimaryAxis(), "normal"] }],
			/**
			* Justify Items
			* @see https://tailwindcss.com/docs/justify-items
			*/
			"justify-items": [{ "justify-items": [...scaleAlignSecondaryAxis(), "normal"] }],
			/**
			* Justify Self
			* @see https://tailwindcss.com/docs/justify-self
			*/
			"justify-self": [{ "justify-self": ["auto", ...scaleAlignSecondaryAxis()] }],
			/**
			* Align Content
			* @see https://tailwindcss.com/docs/align-content
			*/
			"align-content": [{ content: ["normal", ...scaleAlignPrimaryAxis()] }],
			/**
			* Align Items
			* @see https://tailwindcss.com/docs/align-items
			*/
			"align-items": [{ items: [...scaleAlignSecondaryAxis(), { baseline: ["", "last"] }] }],
			/**
			* Align Self
			* @see https://tailwindcss.com/docs/align-self
			*/
			"align-self": [{ self: [
				"auto",
				...scaleAlignSecondaryAxis(),
				{ baseline: ["", "last"] }
			] }],
			/**
			* Place Content
			* @see https://tailwindcss.com/docs/place-content
			*/
			"place-content": [{ "place-content": scaleAlignPrimaryAxis() }],
			/**
			* Place Items
			* @see https://tailwindcss.com/docs/place-items
			*/
			"place-items": [{ "place-items": [...scaleAlignSecondaryAxis(), "baseline"] }],
			/**
			* Place Self
			* @see https://tailwindcss.com/docs/place-self
			*/
			"place-self": [{ "place-self": ["auto", ...scaleAlignSecondaryAxis()] }],
			/**
			* Padding
			* @see https://tailwindcss.com/docs/padding
			*/
			p: [{ p: scaleUnambiguousSpacing() }],
			/**
			* Padding Inline
			* @see https://tailwindcss.com/docs/padding
			*/
			px: [{ px: scaleUnambiguousSpacing() }],
			/**
			* Padding Block
			* @see https://tailwindcss.com/docs/padding
			*/
			py: [{ py: scaleUnambiguousSpacing() }],
			/**
			* Padding Inline Start
			* @see https://tailwindcss.com/docs/padding
			*/
			ps: [{ ps: scaleUnambiguousSpacing() }],
			/**
			* Padding Inline End
			* @see https://tailwindcss.com/docs/padding
			*/
			pe: [{ pe: scaleUnambiguousSpacing() }],
			/**
			* Padding Block Start
			* @see https://tailwindcss.com/docs/padding
			*/
			pbs: [{ pbs: scaleUnambiguousSpacing() }],
			/**
			* Padding Block End
			* @see https://tailwindcss.com/docs/padding
			*/
			pbe: [{ pbe: scaleUnambiguousSpacing() }],
			/**
			* Padding Top
			* @see https://tailwindcss.com/docs/padding
			*/
			pt: [{ pt: scaleUnambiguousSpacing() }],
			/**
			* Padding Right
			* @see https://tailwindcss.com/docs/padding
			*/
			pr: [{ pr: scaleUnambiguousSpacing() }],
			/**
			* Padding Bottom
			* @see https://tailwindcss.com/docs/padding
			*/
			pb: [{ pb: scaleUnambiguousSpacing() }],
			/**
			* Padding Left
			* @see https://tailwindcss.com/docs/padding
			*/
			pl: [{ pl: scaleUnambiguousSpacing() }],
			/**
			* Margin
			* @see https://tailwindcss.com/docs/margin
			*/
			m: [{ m: scaleMargin() }],
			/**
			* Margin Inline
			* @see https://tailwindcss.com/docs/margin
			*/
			mx: [{ mx: scaleMargin() }],
			/**
			* Margin Block
			* @see https://tailwindcss.com/docs/margin
			*/
			my: [{ my: scaleMargin() }],
			/**
			* Margin Inline Start
			* @see https://tailwindcss.com/docs/margin
			*/
			ms: [{ ms: scaleMargin() }],
			/**
			* Margin Inline End
			* @see https://tailwindcss.com/docs/margin
			*/
			me: [{ me: scaleMargin() }],
			/**
			* Margin Block Start
			* @see https://tailwindcss.com/docs/margin
			*/
			mbs: [{ mbs: scaleMargin() }],
			/**
			* Margin Block End
			* @see https://tailwindcss.com/docs/margin
			*/
			mbe: [{ mbe: scaleMargin() }],
			/**
			* Margin Top
			* @see https://tailwindcss.com/docs/margin
			*/
			mt: [{ mt: scaleMargin() }],
			/**
			* Margin Right
			* @see https://tailwindcss.com/docs/margin
			*/
			mr: [{ mr: scaleMargin() }],
			/**
			* Margin Bottom
			* @see https://tailwindcss.com/docs/margin
			*/
			mb: [{ mb: scaleMargin() }],
			/**
			* Margin Left
			* @see https://tailwindcss.com/docs/margin
			*/
			ml: [{ ml: scaleMargin() }],
			/**
			* Space Between X
			* @see https://tailwindcss.com/docs/margin#adding-space-between-children
			*/
			"space-x": [{ "space-x": scaleUnambiguousSpacing() }],
			/**
			* Space Between X Reverse
			* @see https://tailwindcss.com/docs/margin#adding-space-between-children
			*/
			"space-x-reverse": ["space-x-reverse"],
			/**
			* Space Between Y
			* @see https://tailwindcss.com/docs/margin#adding-space-between-children
			*/
			"space-y": [{ "space-y": scaleUnambiguousSpacing() }],
			/**
			* Space Between Y Reverse
			* @see https://tailwindcss.com/docs/margin#adding-space-between-children
			*/
			"space-y-reverse": ["space-y-reverse"],
			/**
			* Size
			* @see https://tailwindcss.com/docs/width#setting-both-width-and-height
			*/
			size: [{ size: scaleSizing() }],
			/**
			* Inline Size
			* @see https://tailwindcss.com/docs/inline-size
			*/
			"inline-size": [{ inline: ["auto", ...scaleSizingInline()] }],
			/**
			* Min-Inline Size
			* @see https://tailwindcss.com/docs/min-inline-size
			*/
			"min-inline-size": [{ "min-inline": ["auto", ...scaleSizingInline()] }],
			/**
			* Max-Inline Size
			* @see https://tailwindcss.com/docs/max-inline-size
			*/
			"max-inline-size": [{ "max-inline": ["none", ...scaleSizingInline()] }],
			/**
			* Block Size
			* @see https://tailwindcss.com/docs/block-size
			*/
			"block-size": [{ block: ["auto", ...scaleSizingBlock()] }],
			/**
			* Min-Block Size
			* @see https://tailwindcss.com/docs/min-block-size
			*/
			"min-block-size": [{ "min-block": ["auto", ...scaleSizingBlock()] }],
			/**
			* Max-Block Size
			* @see https://tailwindcss.com/docs/max-block-size
			*/
			"max-block-size": [{ "max-block": ["none", ...scaleSizingBlock()] }],
			/**
			* Width
			* @see https://tailwindcss.com/docs/width
			*/
			w: [{ w: [
				themeContainer,
				"screen",
				...scaleSizing()
			] }],
			/**
			* Min-Width
			* @see https://tailwindcss.com/docs/min-width
			*/
			"min-w": [{ "min-w": [
				themeContainer,
				"screen",
				"none",
				...scaleSizing()
			] }],
			/**
			* Max-Width
			* @see https://tailwindcss.com/docs/max-width
			*/
			"max-w": [{ "max-w": [
				themeContainer,
				"screen",
				"none",
				"prose",
				{ screen: [themeBreakpoint] },
				...scaleSizing()
			] }],
			/**
			* Height
			* @see https://tailwindcss.com/docs/height
			*/
			h: [{ h: [
				"screen",
				"lh",
				...scaleSizing()
			] }],
			/**
			* Min-Height
			* @see https://tailwindcss.com/docs/min-height
			*/
			"min-h": [{ "min-h": [
				"screen",
				"lh",
				"none",
				...scaleSizing()
			] }],
			/**
			* Max-Height
			* @see https://tailwindcss.com/docs/max-height
			*/
			"max-h": [{ "max-h": [
				"screen",
				"lh",
				"none",
				...scaleSizing()
			] }],
			/**
			* Font Size
			* @see https://tailwindcss.com/docs/font-size
			*/
			"font-size": [{ text: [
				"base",
				themeText,
				isArbitraryVariableLength,
				isArbitraryLength
			] }],
			/**
			* Font Smoothing
			* @see https://tailwindcss.com/docs/font-smoothing
			*/
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			/**
			* Font Style
			* @see https://tailwindcss.com/docs/font-style
			*/
			"font-style": ["italic", "not-italic"],
			/**
			* Font Weight
			* @see https://tailwindcss.com/docs/font-weight
			*/
			"font-weight": [{ font: [
				themeFontWeight,
				isArbitraryVariableWeight,
				isArbitraryWeight
			] }],
			/**
			* Font Stretch
			* @see https://tailwindcss.com/docs/font-stretch
			*/
			"font-stretch": [{ "font-stretch": [
				"ultra-condensed",
				"extra-condensed",
				"condensed",
				"semi-condensed",
				"normal",
				"semi-expanded",
				"expanded",
				"extra-expanded",
				"ultra-expanded",
				isPercent,
				isArbitraryValue
			] }],
			/**
			* Font Family
			* @see https://tailwindcss.com/docs/font-family
			*/
			"font-family": [{ font: [
				isArbitraryVariableFamilyName,
				isArbitraryFamilyName,
				themeFont
			] }],
			/**
			* Font Feature Settings
			* @see https://tailwindcss.com/docs/font-feature-settings
			*/
			"font-features": [{ "font-features": [isArbitraryValue] }],
			/**
			* Font Variant Numeric
			* @see https://tailwindcss.com/docs/font-variant-numeric
			*/
			"fvn-normal": ["normal-nums"],
			/**
			* Font Variant Numeric
			* @see https://tailwindcss.com/docs/font-variant-numeric
			*/
			"fvn-ordinal": ["ordinal"],
			/**
			* Font Variant Numeric
			* @see https://tailwindcss.com/docs/font-variant-numeric
			*/
			"fvn-slashed-zero": ["slashed-zero"],
			/**
			* Font Variant Numeric
			* @see https://tailwindcss.com/docs/font-variant-numeric
			*/
			"fvn-figure": ["lining-nums", "oldstyle-nums"],
			/**
			* Font Variant Numeric
			* @see https://tailwindcss.com/docs/font-variant-numeric
			*/
			"fvn-spacing": ["proportional-nums", "tabular-nums"],
			/**
			* Font Variant Numeric
			* @see https://tailwindcss.com/docs/font-variant-numeric
			*/
			"fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
			/**
			* Letter Spacing
			* @see https://tailwindcss.com/docs/letter-spacing
			*/
			tracking: [{ tracking: [
				themeTracking,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Line Clamp
			* @see https://tailwindcss.com/docs/line-clamp
			*/
			"line-clamp": [{ "line-clamp": [
				isNumber,
				"none",
				isArbitraryVariable,
				isArbitraryNumber
			] }],
			/**
			* Line Height
			* @see https://tailwindcss.com/docs/line-height
			*/
			leading: [{ leading: [
				"none",
				themeLeading,
				...scaleUnambiguousSpacing()
			] }],
			/**
			* List Style Image
			* @see https://tailwindcss.com/docs/list-style-image
			*/
			"list-image": [{ "list-image": [
				"none",
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* List Style Position
			* @see https://tailwindcss.com/docs/list-style-position
			*/
			"list-style-position": [{ list: ["inside", "outside"] }],
			/**
			* List Style Type
			* @see https://tailwindcss.com/docs/list-style-type
			*/
			"list-style-type": [{ list: [
				"disc",
				"decimal",
				"none",
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Text Alignment
			* @see https://tailwindcss.com/docs/text-align
			*/
			"text-alignment": [{ text: [
				"left",
				"center",
				"right",
				"justify",
				"start",
				"end"
			] }],
			/**
			* Placeholder Color
			* @deprecated since Tailwind CSS v3.0.0
			* @see https://v3.tailwindcss.com/docs/placeholder-color
			*/
			"placeholder-color": [{ placeholder: scaleColor() }],
			/**
			* Text Color
			* @see https://tailwindcss.com/docs/text-color
			*/
			"text-color": [{ text: scaleColor() }],
			/**
			* Text Decoration
			* @see https://tailwindcss.com/docs/text-decoration
			*/
			"text-decoration": [
				"underline",
				"overline",
				"line-through",
				"no-underline"
			],
			/**
			* Text Decoration Style
			* @see https://tailwindcss.com/docs/text-decoration-style
			*/
			"text-decoration-style": [{ decoration: [...scaleLineStyle(), "wavy"] }],
			/**
			* Text Decoration Thickness
			* @see https://tailwindcss.com/docs/text-decoration-thickness
			*/
			"text-decoration-thickness": [{ decoration: [
				isNumber,
				"from-font",
				"auto",
				isArbitraryVariable,
				isArbitraryLength
			] }],
			/**
			* Text Decoration Color
			* @see https://tailwindcss.com/docs/text-decoration-color
			*/
			"text-decoration-color": [{ decoration: scaleColor() }],
			/**
			* Text Underline Offset
			* @see https://tailwindcss.com/docs/text-underline-offset
			*/
			"underline-offset": [{ "underline-offset": [
				isNumber,
				"auto",
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Text Transform
			* @see https://tailwindcss.com/docs/text-transform
			*/
			"text-transform": [
				"uppercase",
				"lowercase",
				"capitalize",
				"normal-case"
			],
			/**
			* Text Overflow
			* @see https://tailwindcss.com/docs/text-overflow
			*/
			"text-overflow": [
				"truncate",
				"text-ellipsis",
				"text-clip"
			],
			/**
			* Text Wrap
			* @see https://tailwindcss.com/docs/text-wrap
			*/
			"text-wrap": [{ text: [
				"wrap",
				"nowrap",
				"balance",
				"pretty"
			] }],
			/**
			* Text Indent
			* @see https://tailwindcss.com/docs/text-indent
			*/
			indent: [{ indent: scaleUnambiguousSpacing() }],
			/**
			* Tab Size
			* @see https://tailwindcss.com/docs/tab-size
			*/
			"tab-size": [{ tab: [
				isInteger,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Vertical Alignment
			* @see https://tailwindcss.com/docs/vertical-align
			*/
			"vertical-align": [{ align: [
				"baseline",
				"top",
				"middle",
				"bottom",
				"text-top",
				"text-bottom",
				"sub",
				"super",
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Whitespace
			* @see https://tailwindcss.com/docs/whitespace
			*/
			whitespace: [{ whitespace: [
				"normal",
				"nowrap",
				"pre",
				"pre-line",
				"pre-wrap",
				"break-spaces"
			] }],
			/**
			* Word Break
			* @see https://tailwindcss.com/docs/word-break
			*/
			break: [{ break: [
				"normal",
				"words",
				"all",
				"keep"
			] }],
			/**
			* Overflow Wrap
			* @see https://tailwindcss.com/docs/overflow-wrap
			*/
			wrap: [{ wrap: [
				"break-word",
				"anywhere",
				"normal"
			] }],
			/**
			* Hyphens
			* @see https://tailwindcss.com/docs/hyphens
			*/
			hyphens: [{ hyphens: [
				"none",
				"manual",
				"auto"
			] }],
			/**
			* Content
			* @see https://tailwindcss.com/docs/content
			*/
			content: [{ content: [
				"none",
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Background Attachment
			* @see https://tailwindcss.com/docs/background-attachment
			*/
			"bg-attachment": [{ bg: [
				"fixed",
				"local",
				"scroll"
			] }],
			/**
			* Background Clip
			* @see https://tailwindcss.com/docs/background-clip
			*/
			"bg-clip": [{ "bg-clip": [
				"border",
				"padding",
				"content",
				"text"
			] }],
			/**
			* Background Origin
			* @see https://tailwindcss.com/docs/background-origin
			*/
			"bg-origin": [{ "bg-origin": [
				"border",
				"padding",
				"content"
			] }],
			/**
			* Background Position
			* @see https://tailwindcss.com/docs/background-position
			*/
			"bg-position": [{ bg: scaleBgPosition() }],
			/**
			* Background Repeat
			* @see https://tailwindcss.com/docs/background-repeat
			*/
			"bg-repeat": [{ bg: scaleBgRepeat() }],
			/**
			* Background Size
			* @see https://tailwindcss.com/docs/background-size
			*/
			"bg-size": [{ bg: scaleBgSize() }],
			/**
			* Background Image
			* @see https://tailwindcss.com/docs/background-image
			*/
			"bg-image": [{ bg: [
				"none",
				{
					linear: [
						{ to: [
							"t",
							"tr",
							"r",
							"br",
							"b",
							"bl",
							"l",
							"tl"
						] },
						isInteger,
						isArbitraryVariable,
						isArbitraryValue
					],
					radial: [
						"",
						isArbitraryVariable,
						isArbitraryValue
					],
					conic: [
						"",
						isInteger,
						isArbitraryVariable,
						isArbitraryValue
					]
				},
				isArbitraryVariableImage,
				isArbitraryImage
			] }],
			/**
			* Background Color
			* @see https://tailwindcss.com/docs/background-color
			*/
			"bg-color": [{ bg: scaleColor() }],
			/**
			* Gradient Color Stops From Position
			* @see https://tailwindcss.com/docs/gradient-color-stops
			*/
			"gradient-from-pos": [{ from: scaleGradientStopPosition() }],
			/**
			* Gradient Color Stops Via Position
			* @see https://tailwindcss.com/docs/gradient-color-stops
			*/
			"gradient-via-pos": [{ via: scaleGradientStopPosition() }],
			/**
			* Gradient Color Stops To Position
			* @see https://tailwindcss.com/docs/gradient-color-stops
			*/
			"gradient-to-pos": [{ to: scaleGradientStopPosition() }],
			/**
			* Gradient Color Stops From
			* @see https://tailwindcss.com/docs/gradient-color-stops
			*/
			"gradient-from": [{ from: scaleColor() }],
			/**
			* Gradient Color Stops Via
			* @see https://tailwindcss.com/docs/gradient-color-stops
			*/
			"gradient-via": [{ via: scaleColor() }],
			/**
			* Gradient Color Stops To
			* @see https://tailwindcss.com/docs/gradient-color-stops
			*/
			"gradient-to": [{ to: scaleColor() }],
			/**
			* Border Radius
			* @see https://tailwindcss.com/docs/border-radius
			*/
			rounded: [{ rounded: scaleRadius() }],
			/**
			* Border Radius Start
			* @see https://tailwindcss.com/docs/border-radius
			*/
			"rounded-s": [{ "rounded-s": scaleRadius() }],
			/**
			* Border Radius End
			* @see https://tailwindcss.com/docs/border-radius
			*/
			"rounded-e": [{ "rounded-e": scaleRadius() }],
			/**
			* Border Radius Top
			* @see https://tailwindcss.com/docs/border-radius
			*/
			"rounded-t": [{ "rounded-t": scaleRadius() }],
			/**
			* Border Radius Right
			* @see https://tailwindcss.com/docs/border-radius
			*/
			"rounded-r": [{ "rounded-r": scaleRadius() }],
			/**
			* Border Radius Bottom
			* @see https://tailwindcss.com/docs/border-radius
			*/
			"rounded-b": [{ "rounded-b": scaleRadius() }],
			/**
			* Border Radius Left
			* @see https://tailwindcss.com/docs/border-radius
			*/
			"rounded-l": [{ "rounded-l": scaleRadius() }],
			/**
			* Border Radius Start Start
			* @see https://tailwindcss.com/docs/border-radius
			*/
			"rounded-ss": [{ "rounded-ss": scaleRadius() }],
			/**
			* Border Radius Start End
			* @see https://tailwindcss.com/docs/border-radius
			*/
			"rounded-se": [{ "rounded-se": scaleRadius() }],
			/**
			* Border Radius End End
			* @see https://tailwindcss.com/docs/border-radius
			*/
			"rounded-ee": [{ "rounded-ee": scaleRadius() }],
			/**
			* Border Radius End Start
			* @see https://tailwindcss.com/docs/border-radius
			*/
			"rounded-es": [{ "rounded-es": scaleRadius() }],
			/**
			* Border Radius Top Left
			* @see https://tailwindcss.com/docs/border-radius
			*/
			"rounded-tl": [{ "rounded-tl": scaleRadius() }],
			/**
			* Border Radius Top Right
			* @see https://tailwindcss.com/docs/border-radius
			*/
			"rounded-tr": [{ "rounded-tr": scaleRadius() }],
			/**
			* Border Radius Bottom Right
			* @see https://tailwindcss.com/docs/border-radius
			*/
			"rounded-br": [{ "rounded-br": scaleRadius() }],
			/**
			* Border Radius Bottom Left
			* @see https://tailwindcss.com/docs/border-radius
			*/
			"rounded-bl": [{ "rounded-bl": scaleRadius() }],
			/**
			* Border Width
			* @see https://tailwindcss.com/docs/border-width
			*/
			"border-w": [{ border: scaleBorderWidth() }],
			/**
			* Border Width Inline
			* @see https://tailwindcss.com/docs/border-width
			*/
			"border-w-x": [{ "border-x": scaleBorderWidth() }],
			/**
			* Border Width Block
			* @see https://tailwindcss.com/docs/border-width
			*/
			"border-w-y": [{ "border-y": scaleBorderWidth() }],
			/**
			* Border Width Inline Start
			* @see https://tailwindcss.com/docs/border-width
			*/
			"border-w-s": [{ "border-s": scaleBorderWidth() }],
			/**
			* Border Width Inline End
			* @see https://tailwindcss.com/docs/border-width
			*/
			"border-w-e": [{ "border-e": scaleBorderWidth() }],
			/**
			* Border Width Block Start
			* @see https://tailwindcss.com/docs/border-width
			*/
			"border-w-bs": [{ "border-bs": scaleBorderWidth() }],
			/**
			* Border Width Block End
			* @see https://tailwindcss.com/docs/border-width
			*/
			"border-w-be": [{ "border-be": scaleBorderWidth() }],
			/**
			* Border Width Top
			* @see https://tailwindcss.com/docs/border-width
			*/
			"border-w-t": [{ "border-t": scaleBorderWidth() }],
			/**
			* Border Width Right
			* @see https://tailwindcss.com/docs/border-width
			*/
			"border-w-r": [{ "border-r": scaleBorderWidth() }],
			/**
			* Border Width Bottom
			* @see https://tailwindcss.com/docs/border-width
			*/
			"border-w-b": [{ "border-b": scaleBorderWidth() }],
			/**
			* Border Width Left
			* @see https://tailwindcss.com/docs/border-width
			*/
			"border-w-l": [{ "border-l": scaleBorderWidth() }],
			/**
			* Divide Width X
			* @see https://tailwindcss.com/docs/border-width#between-children
			*/
			"divide-x": [{ "divide-x": scaleBorderWidth() }],
			/**
			* Divide Width X Reverse
			* @see https://tailwindcss.com/docs/border-width#between-children
			*/
			"divide-x-reverse": ["divide-x-reverse"],
			/**
			* Divide Width Y
			* @see https://tailwindcss.com/docs/border-width#between-children
			*/
			"divide-y": [{ "divide-y": scaleBorderWidth() }],
			/**
			* Divide Width Y Reverse
			* @see https://tailwindcss.com/docs/border-width#between-children
			*/
			"divide-y-reverse": ["divide-y-reverse"],
			/**
			* Border Style
			* @see https://tailwindcss.com/docs/border-style
			*/
			"border-style": [{ border: [
				...scaleLineStyle(),
				"hidden",
				"none"
			] }],
			/**
			* Divide Style
			* @see https://tailwindcss.com/docs/border-style#setting-the-divider-style
			*/
			"divide-style": [{ divide: [
				...scaleLineStyle(),
				"hidden",
				"none"
			] }],
			/**
			* Border Color
			* @see https://tailwindcss.com/docs/border-color
			*/
			"border-color": [{ border: scaleColor() }],
			/**
			* Border Color Inline
			* @see https://tailwindcss.com/docs/border-color
			*/
			"border-color-x": [{ "border-x": scaleColor() }],
			/**
			* Border Color Block
			* @see https://tailwindcss.com/docs/border-color
			*/
			"border-color-y": [{ "border-y": scaleColor() }],
			/**
			* Border Color Inline Start
			* @see https://tailwindcss.com/docs/border-color
			*/
			"border-color-s": [{ "border-s": scaleColor() }],
			/**
			* Border Color Inline End
			* @see https://tailwindcss.com/docs/border-color
			*/
			"border-color-e": [{ "border-e": scaleColor() }],
			/**
			* Border Color Block Start
			* @see https://tailwindcss.com/docs/border-color
			*/
			"border-color-bs": [{ "border-bs": scaleColor() }],
			/**
			* Border Color Block End
			* @see https://tailwindcss.com/docs/border-color
			*/
			"border-color-be": [{ "border-be": scaleColor() }],
			/**
			* Border Color Top
			* @see https://tailwindcss.com/docs/border-color
			*/
			"border-color-t": [{ "border-t": scaleColor() }],
			/**
			* Border Color Right
			* @see https://tailwindcss.com/docs/border-color
			*/
			"border-color-r": [{ "border-r": scaleColor() }],
			/**
			* Border Color Bottom
			* @see https://tailwindcss.com/docs/border-color
			*/
			"border-color-b": [{ "border-b": scaleColor() }],
			/**
			* Border Color Left
			* @see https://tailwindcss.com/docs/border-color
			*/
			"border-color-l": [{ "border-l": scaleColor() }],
			/**
			* Divide Color
			* @see https://tailwindcss.com/docs/divide-color
			*/
			"divide-color": [{ divide: scaleColor() }],
			/**
			* Outline Style
			* @see https://tailwindcss.com/docs/outline-style
			*/
			"outline-style": [{ outline: [
				...scaleLineStyle(),
				"none",
				"hidden"
			] }],
			/**
			* Outline Offset
			* @see https://tailwindcss.com/docs/outline-offset
			*/
			"outline-offset": [{ "outline-offset": [
				isNumber,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Outline Width
			* @see https://tailwindcss.com/docs/outline-width
			*/
			"outline-w": [{ outline: [
				"",
				isNumber,
				isArbitraryVariableLength,
				isArbitraryLength
			] }],
			/**
			* Outline Color
			* @see https://tailwindcss.com/docs/outline-color
			*/
			"outline-color": [{ outline: scaleColor() }],
			/**
			* Box Shadow
			* @see https://tailwindcss.com/docs/box-shadow
			*/
			shadow: [{ shadow: [
				"",
				"inner",
				"none",
				themeShadow,
				isArbitraryVariableShadow,
				isArbitraryShadow
			] }],
			/**
			* Box Shadow Color
			* @see https://tailwindcss.com/docs/box-shadow#setting-the-shadow-color
			*/
			"shadow-color": [{ shadow: scaleColor() }],
			/**
			* Inset Box Shadow
			* @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-shadow
			*/
			"inset-shadow": [{ "inset-shadow": [
				"none",
				themeInsetShadow,
				isArbitraryVariableShadow,
				isArbitraryShadow
			] }],
			/**
			* Inset Box Shadow Color
			* @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-shadow-color
			*/
			"inset-shadow-color": [{ "inset-shadow": scaleColor() }],
			/**
			* Ring Width
			* @see https://tailwindcss.com/docs/box-shadow#adding-a-ring
			*/
			"ring-w": [{ ring: scaleBorderWidth() }],
			/**
			* Ring Width Inset
			* @see https://v3.tailwindcss.com/docs/ring-width#inset-rings
			* @deprecated since Tailwind CSS v4.0.0
			* @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
			*/
			"ring-w-inset": ["ring-inset"],
			/**
			* Ring Color
			* @see https://tailwindcss.com/docs/box-shadow#setting-the-ring-color
			*/
			"ring-color": [{ ring: scaleColor() }],
			/**
			* Ring Offset Width
			* @see https://v3.tailwindcss.com/docs/ring-offset-width
			* @deprecated since Tailwind CSS v4.0.0
			* @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
			*/
			"ring-offset-w": [{ "ring-offset": [isNumber, isArbitraryLength] }],
			/**
			* Ring Offset Color
			* @see https://v3.tailwindcss.com/docs/ring-offset-color
			* @deprecated since Tailwind CSS v4.0.0
			* @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
			*/
			"ring-offset-color": [{ "ring-offset": scaleColor() }],
			/**
			* Inset Ring Width
			* @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-ring
			*/
			"inset-ring-w": [{ "inset-ring": scaleBorderWidth() }],
			/**
			* Inset Ring Color
			* @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-ring-color
			*/
			"inset-ring-color": [{ "inset-ring": scaleColor() }],
			/**
			* Text Shadow
			* @see https://tailwindcss.com/docs/text-shadow
			*/
			"text-shadow": [{ "text-shadow": [
				"none",
				themeTextShadow,
				isArbitraryVariableShadow,
				isArbitraryShadow
			] }],
			/**
			* Text Shadow Color
			* @see https://tailwindcss.com/docs/text-shadow#setting-the-shadow-color
			*/
			"text-shadow-color": [{ "text-shadow": scaleColor() }],
			/**
			* Opacity
			* @see https://tailwindcss.com/docs/opacity
			*/
			opacity: [{ opacity: [
				isNumber,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Mix Blend Mode
			* @see https://tailwindcss.com/docs/mix-blend-mode
			*/
			"mix-blend": [{ "mix-blend": [
				...scaleBlendMode(),
				"plus-darker",
				"plus-lighter"
			] }],
			/**
			* Background Blend Mode
			* @see https://tailwindcss.com/docs/background-blend-mode
			*/
			"bg-blend": [{ "bg-blend": scaleBlendMode() }],
			/**
			* Mask Clip
			* @see https://tailwindcss.com/docs/mask-clip
			*/
			"mask-clip": [{ "mask-clip": [
				"border",
				"padding",
				"content",
				"fill",
				"stroke",
				"view"
			] }, "mask-no-clip"],
			/**
			* Mask Composite
			* @see https://tailwindcss.com/docs/mask-composite
			*/
			"mask-composite": [{ mask: [
				"add",
				"subtract",
				"intersect",
				"exclude"
			] }],
			/**
			* Mask Image
			* @see https://tailwindcss.com/docs/mask-image
			*/
			"mask-image-linear-pos": [{ "mask-linear": [isNumber] }],
			"mask-image-linear-from-pos": [{ "mask-linear-from": scaleMaskImagePosition() }],
			"mask-image-linear-to-pos": [{ "mask-linear-to": scaleMaskImagePosition() }],
			"mask-image-linear-from-color": [{ "mask-linear-from": scaleColor() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": scaleColor() }],
			"mask-image-t-from-pos": [{ "mask-t-from": scaleMaskImagePosition() }],
			"mask-image-t-to-pos": [{ "mask-t-to": scaleMaskImagePosition() }],
			"mask-image-t-from-color": [{ "mask-t-from": scaleColor() }],
			"mask-image-t-to-color": [{ "mask-t-to": scaleColor() }],
			"mask-image-r-from-pos": [{ "mask-r-from": scaleMaskImagePosition() }],
			"mask-image-r-to-pos": [{ "mask-r-to": scaleMaskImagePosition() }],
			"mask-image-r-from-color": [{ "mask-r-from": scaleColor() }],
			"mask-image-r-to-color": [{ "mask-r-to": scaleColor() }],
			"mask-image-b-from-pos": [{ "mask-b-from": scaleMaskImagePosition() }],
			"mask-image-b-to-pos": [{ "mask-b-to": scaleMaskImagePosition() }],
			"mask-image-b-from-color": [{ "mask-b-from": scaleColor() }],
			"mask-image-b-to-color": [{ "mask-b-to": scaleColor() }],
			"mask-image-l-from-pos": [{ "mask-l-from": scaleMaskImagePosition() }],
			"mask-image-l-to-pos": [{ "mask-l-to": scaleMaskImagePosition() }],
			"mask-image-l-from-color": [{ "mask-l-from": scaleColor() }],
			"mask-image-l-to-color": [{ "mask-l-to": scaleColor() }],
			"mask-image-x-from-pos": [{ "mask-x-from": scaleMaskImagePosition() }],
			"mask-image-x-to-pos": [{ "mask-x-to": scaleMaskImagePosition() }],
			"mask-image-x-from-color": [{ "mask-x-from": scaleColor() }],
			"mask-image-x-to-color": [{ "mask-x-to": scaleColor() }],
			"mask-image-y-from-pos": [{ "mask-y-from": scaleMaskImagePosition() }],
			"mask-image-y-to-pos": [{ "mask-y-to": scaleMaskImagePosition() }],
			"mask-image-y-from-color": [{ "mask-y-from": scaleColor() }],
			"mask-image-y-to-color": [{ "mask-y-to": scaleColor() }],
			"mask-image-radial": [{ "mask-radial": [isArbitraryVariable, isArbitraryValue] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": scaleMaskImagePosition() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": scaleMaskImagePosition() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": scaleColor() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": scaleColor() }],
			"mask-image-radial-shape": [{ "mask-radial": ["circle", "ellipse"] }],
			"mask-image-radial-size": [{ "mask-radial": [{
				closest: ["side", "corner"],
				farthest: ["side", "corner"]
			}] }],
			"mask-image-radial-pos": [{ "mask-radial-at": scalePosition() }],
			"mask-image-conic-pos": [{ "mask-conic": [isNumber] }],
			"mask-image-conic-from-pos": [{ "mask-conic-from": scaleMaskImagePosition() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": scaleMaskImagePosition() }],
			"mask-image-conic-from-color": [{ "mask-conic-from": scaleColor() }],
			"mask-image-conic-to-color": [{ "mask-conic-to": scaleColor() }],
			/**
			* Mask Mode
			* @see https://tailwindcss.com/docs/mask-mode
			*/
			"mask-mode": [{ mask: [
				"alpha",
				"luminance",
				"match"
			] }],
			/**
			* Mask Origin
			* @see https://tailwindcss.com/docs/mask-origin
			*/
			"mask-origin": [{ "mask-origin": [
				"border",
				"padding",
				"content",
				"fill",
				"stroke",
				"view"
			] }],
			/**
			* Mask Position
			* @see https://tailwindcss.com/docs/mask-position
			*/
			"mask-position": [{ mask: scaleBgPosition() }],
			/**
			* Mask Repeat
			* @see https://tailwindcss.com/docs/mask-repeat
			*/
			"mask-repeat": [{ mask: scaleBgRepeat() }],
			/**
			* Mask Size
			* @see https://tailwindcss.com/docs/mask-size
			*/
			"mask-size": [{ mask: scaleBgSize() }],
			/**
			* Mask Type
			* @see https://tailwindcss.com/docs/mask-type
			*/
			"mask-type": [{ "mask-type": ["alpha", "luminance"] }],
			/**
			* Mask Image
			* @see https://tailwindcss.com/docs/mask-image
			*/
			"mask-image": [{ mask: [
				"none",
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Filter
			* @see https://tailwindcss.com/docs/filter
			*/
			filter: [{ filter: [
				"",
				"none",
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Blur
			* @see https://tailwindcss.com/docs/blur
			*/
			blur: [{ blur: scaleBlur() }],
			/**
			* Brightness
			* @see https://tailwindcss.com/docs/brightness
			*/
			brightness: [{ brightness: [
				isNumber,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Contrast
			* @see https://tailwindcss.com/docs/contrast
			*/
			contrast: [{ contrast: [
				isNumber,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Drop Shadow
			* @see https://tailwindcss.com/docs/drop-shadow
			*/
			"drop-shadow": [{ "drop-shadow": [
				"",
				"none",
				themeDropShadow,
				isArbitraryVariableShadow,
				isArbitraryShadow
			] }],
			/**
			* Drop Shadow Color
			* @see https://tailwindcss.com/docs/filter-drop-shadow#setting-the-shadow-color
			*/
			"drop-shadow-color": [{ "drop-shadow": scaleColor() }],
			/**
			* Grayscale
			* @see https://tailwindcss.com/docs/grayscale
			*/
			grayscale: [{ grayscale: [
				"",
				isNumber,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Hue Rotate
			* @see https://tailwindcss.com/docs/hue-rotate
			*/
			"hue-rotate": [{ "hue-rotate": [
				isNumber,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Invert
			* @see https://tailwindcss.com/docs/invert
			*/
			invert: [{ invert: [
				"",
				isNumber,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Saturate
			* @see https://tailwindcss.com/docs/saturate
			*/
			saturate: [{ saturate: [
				isNumber,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Sepia
			* @see https://tailwindcss.com/docs/sepia
			*/
			sepia: [{ sepia: [
				"",
				isNumber,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Backdrop Filter
			* @see https://tailwindcss.com/docs/backdrop-filter
			*/
			"backdrop-filter": [{ "backdrop-filter": [
				"",
				"none",
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Backdrop Blur
			* @see https://tailwindcss.com/docs/backdrop-blur
			*/
			"backdrop-blur": [{ "backdrop-blur": scaleBlur() }],
			/**
			* Backdrop Brightness
			* @see https://tailwindcss.com/docs/backdrop-brightness
			*/
			"backdrop-brightness": [{ "backdrop-brightness": [
				isNumber,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Backdrop Contrast
			* @see https://tailwindcss.com/docs/backdrop-contrast
			*/
			"backdrop-contrast": [{ "backdrop-contrast": [
				isNumber,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Backdrop Grayscale
			* @see https://tailwindcss.com/docs/backdrop-grayscale
			*/
			"backdrop-grayscale": [{ "backdrop-grayscale": [
				"",
				isNumber,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Backdrop Hue Rotate
			* @see https://tailwindcss.com/docs/backdrop-hue-rotate
			*/
			"backdrop-hue-rotate": [{ "backdrop-hue-rotate": [
				isNumber,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Backdrop Invert
			* @see https://tailwindcss.com/docs/backdrop-invert
			*/
			"backdrop-invert": [{ "backdrop-invert": [
				"",
				isNumber,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Backdrop Opacity
			* @see https://tailwindcss.com/docs/backdrop-opacity
			*/
			"backdrop-opacity": [{ "backdrop-opacity": [
				isNumber,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Backdrop Saturate
			* @see https://tailwindcss.com/docs/backdrop-saturate
			*/
			"backdrop-saturate": [{ "backdrop-saturate": [
				isNumber,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Backdrop Sepia
			* @see https://tailwindcss.com/docs/backdrop-sepia
			*/
			"backdrop-sepia": [{ "backdrop-sepia": [
				"",
				isNumber,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Border Collapse
			* @see https://tailwindcss.com/docs/border-collapse
			*/
			"border-collapse": [{ border: ["collapse", "separate"] }],
			/**
			* Border Spacing
			* @see https://tailwindcss.com/docs/border-spacing
			*/
			"border-spacing": [{ "border-spacing": scaleUnambiguousSpacing() }],
			/**
			* Border Spacing X
			* @see https://tailwindcss.com/docs/border-spacing
			*/
			"border-spacing-x": [{ "border-spacing-x": scaleUnambiguousSpacing() }],
			/**
			* Border Spacing Y
			* @see https://tailwindcss.com/docs/border-spacing
			*/
			"border-spacing-y": [{ "border-spacing-y": scaleUnambiguousSpacing() }],
			/**
			* Table Layout
			* @see https://tailwindcss.com/docs/table-layout
			*/
			"table-layout": [{ table: ["auto", "fixed"] }],
			/**
			* Caption Side
			* @see https://tailwindcss.com/docs/caption-side
			*/
			caption: [{ caption: ["top", "bottom"] }],
			/**
			* Transition Property
			* @see https://tailwindcss.com/docs/transition-property
			*/
			transition: [{ transition: [
				"",
				"all",
				"colors",
				"opacity",
				"shadow",
				"transform",
				"none",
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Transition Behavior
			* @see https://tailwindcss.com/docs/transition-behavior
			*/
			"transition-behavior": [{ transition: ["normal", "discrete"] }],
			/**
			* Transition Duration
			* @see https://tailwindcss.com/docs/transition-duration
			*/
			duration: [{ duration: [
				isNumber,
				"initial",
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Transition Timing Function
			* @see https://tailwindcss.com/docs/transition-timing-function
			*/
			ease: [{ ease: [
				"linear",
				"initial",
				themeEase,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Transition Delay
			* @see https://tailwindcss.com/docs/transition-delay
			*/
			delay: [{ delay: [
				isNumber,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Animation
			* @see https://tailwindcss.com/docs/animation
			*/
			animate: [{ animate: [
				"none",
				themeAnimate,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Backface Visibility
			* @see https://tailwindcss.com/docs/backface-visibility
			*/
			backface: [{ backface: ["hidden", "visible"] }],
			/**
			* Perspective
			* @see https://tailwindcss.com/docs/perspective
			*/
			perspective: [{ perspective: [
				themePerspective,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Perspective Origin
			* @see https://tailwindcss.com/docs/perspective-origin
			*/
			"perspective-origin": [{ "perspective-origin": scalePositionWithArbitrary() }],
			/**
			* Rotate
			* @see https://tailwindcss.com/docs/rotate
			*/
			rotate: [{ rotate: scaleRotate() }],
			/**
			* Rotate X
			* @see https://tailwindcss.com/docs/rotate
			*/
			"rotate-x": [{ "rotate-x": scaleRotate() }],
			/**
			* Rotate Y
			* @see https://tailwindcss.com/docs/rotate
			*/
			"rotate-y": [{ "rotate-y": scaleRotate() }],
			/**
			* Rotate Z
			* @see https://tailwindcss.com/docs/rotate
			*/
			"rotate-z": [{ "rotate-z": scaleRotate() }],
			/**
			* Scale
			* @see https://tailwindcss.com/docs/scale
			*/
			scale: [{ scale: scaleScale() }],
			/**
			* Scale X
			* @see https://tailwindcss.com/docs/scale
			*/
			"scale-x": [{ "scale-x": scaleScale() }],
			/**
			* Scale Y
			* @see https://tailwindcss.com/docs/scale
			*/
			"scale-y": [{ "scale-y": scaleScale() }],
			/**
			* Scale Z
			* @see https://tailwindcss.com/docs/scale
			*/
			"scale-z": [{ "scale-z": scaleScale() }],
			/**
			* Scale 3D
			* @see https://tailwindcss.com/docs/scale
			*/
			"scale-3d": ["scale-3d"],
			/**
			* Skew
			* @see https://tailwindcss.com/docs/skew
			*/
			skew: [{ skew: scaleSkew() }],
			/**
			* Skew X
			* @see https://tailwindcss.com/docs/skew
			*/
			"skew-x": [{ "skew-x": scaleSkew() }],
			/**
			* Skew Y
			* @see https://tailwindcss.com/docs/skew
			*/
			"skew-y": [{ "skew-y": scaleSkew() }],
			/**
			* Transform
			* @see https://tailwindcss.com/docs/transform
			*/
			transform: [{ transform: [
				isArbitraryVariable,
				isArbitraryValue,
				"",
				"none",
				"gpu",
				"cpu"
			] }],
			/**
			* Transform Origin
			* @see https://tailwindcss.com/docs/transform-origin
			*/
			"transform-origin": [{ origin: scalePositionWithArbitrary() }],
			/**
			* Transform Style
			* @see https://tailwindcss.com/docs/transform-style
			*/
			"transform-style": [{ transform: ["3d", "flat"] }],
			/**
			* Translate
			* @see https://tailwindcss.com/docs/translate
			*/
			translate: [{ translate: scaleTranslate() }],
			/**
			* Translate X
			* @see https://tailwindcss.com/docs/translate
			*/
			"translate-x": [{ "translate-x": scaleTranslate() }],
			/**
			* Translate Y
			* @see https://tailwindcss.com/docs/translate
			*/
			"translate-y": [{ "translate-y": scaleTranslate() }],
			/**
			* Translate Z
			* @see https://tailwindcss.com/docs/translate
			*/
			"translate-z": [{ "translate-z": scaleTranslate() }],
			/**
			* Translate None
			* @see https://tailwindcss.com/docs/translate
			*/
			"translate-none": ["translate-none"],
			/**
			* Zoom
			* @see https://tailwindcss.com/docs/zoom
			*/
			zoom: [{ zoom: [
				isInteger,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Accent Color
			* @see https://tailwindcss.com/docs/accent-color
			*/
			accent: [{ accent: scaleColor() }],
			/**
			* Appearance
			* @see https://tailwindcss.com/docs/appearance
			*/
			appearance: [{ appearance: ["none", "auto"] }],
			/**
			* Caret Color
			* @see https://tailwindcss.com/docs/just-in-time-mode#caret-color-utilities
			*/
			"caret-color": [{ caret: scaleColor() }],
			/**
			* Color Scheme
			* @see https://tailwindcss.com/docs/color-scheme
			*/
			"color-scheme": [{ scheme: [
				"normal",
				"dark",
				"light",
				"light-dark",
				"only-dark",
				"only-light"
			] }],
			/**
			* Cursor
			* @see https://tailwindcss.com/docs/cursor
			*/
			cursor: [{ cursor: [
				"auto",
				"default",
				"pointer",
				"wait",
				"text",
				"move",
				"help",
				"not-allowed",
				"none",
				"context-menu",
				"progress",
				"cell",
				"crosshair",
				"vertical-text",
				"alias",
				"copy",
				"no-drop",
				"grab",
				"grabbing",
				"all-scroll",
				"col-resize",
				"row-resize",
				"n-resize",
				"e-resize",
				"s-resize",
				"w-resize",
				"ne-resize",
				"nw-resize",
				"se-resize",
				"sw-resize",
				"ew-resize",
				"ns-resize",
				"nesw-resize",
				"nwse-resize",
				"zoom-in",
				"zoom-out",
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Field Sizing
			* @see https://tailwindcss.com/docs/field-sizing
			*/
			"field-sizing": [{ "field-sizing": ["fixed", "content"] }],
			/**
			* Pointer Events
			* @see https://tailwindcss.com/docs/pointer-events
			*/
			"pointer-events": [{ "pointer-events": ["auto", "none"] }],
			/**
			* Resize
			* @see https://tailwindcss.com/docs/resize
			*/
			resize: [{ resize: [
				"none",
				"",
				"y",
				"x"
			] }],
			/**
			* Scroll Behavior
			* @see https://tailwindcss.com/docs/scroll-behavior
			*/
			"scroll-behavior": [{ scroll: ["auto", "smooth"] }],
			/**
			* Scrollbar Thumb Color
			* @see https://tailwindcss.com/docs/scrollbar-color
			*/
			"scrollbar-thumb-color": [{ "scrollbar-thumb": scaleColor() }],
			/**
			* Scrollbar Track Color
			* @see https://tailwindcss.com/docs/scrollbar-color
			*/
			"scrollbar-track-color": [{ "scrollbar-track": scaleColor() }],
			/**
			* Scrollbar Gutter
			* @see https://tailwindcss.com/docs/scrollbar-gutter
			*/
			"scrollbar-gutter": [{ "scrollbar-gutter": [
				"auto",
				"stable",
				"both"
			] }],
			/**
			* Scrollbar Width
			* @see https://tailwindcss.com/docs/scrollbar-width
			*/
			"scrollbar-w": [{ scrollbar: [
				"auto",
				"thin",
				"none"
			] }],
			/**
			* Scroll Margin
			* @see https://tailwindcss.com/docs/scroll-margin
			*/
			"scroll-m": [{ "scroll-m": scaleUnambiguousSpacing() }],
			/**
			* Scroll Margin Inline
			* @see https://tailwindcss.com/docs/scroll-margin
			*/
			"scroll-mx": [{ "scroll-mx": scaleUnambiguousSpacing() }],
			/**
			* Scroll Margin Block
			* @see https://tailwindcss.com/docs/scroll-margin
			*/
			"scroll-my": [{ "scroll-my": scaleUnambiguousSpacing() }],
			/**
			* Scroll Margin Inline Start
			* @see https://tailwindcss.com/docs/scroll-margin
			*/
			"scroll-ms": [{ "scroll-ms": scaleUnambiguousSpacing() }],
			/**
			* Scroll Margin Inline End
			* @see https://tailwindcss.com/docs/scroll-margin
			*/
			"scroll-me": [{ "scroll-me": scaleUnambiguousSpacing() }],
			/**
			* Scroll Margin Block Start
			* @see https://tailwindcss.com/docs/scroll-margin
			*/
			"scroll-mbs": [{ "scroll-mbs": scaleUnambiguousSpacing() }],
			/**
			* Scroll Margin Block End
			* @see https://tailwindcss.com/docs/scroll-margin
			*/
			"scroll-mbe": [{ "scroll-mbe": scaleUnambiguousSpacing() }],
			/**
			* Scroll Margin Top
			* @see https://tailwindcss.com/docs/scroll-margin
			*/
			"scroll-mt": [{ "scroll-mt": scaleUnambiguousSpacing() }],
			/**
			* Scroll Margin Right
			* @see https://tailwindcss.com/docs/scroll-margin
			*/
			"scroll-mr": [{ "scroll-mr": scaleUnambiguousSpacing() }],
			/**
			* Scroll Margin Bottom
			* @see https://tailwindcss.com/docs/scroll-margin
			*/
			"scroll-mb": [{ "scroll-mb": scaleUnambiguousSpacing() }],
			/**
			* Scroll Margin Left
			* @see https://tailwindcss.com/docs/scroll-margin
			*/
			"scroll-ml": [{ "scroll-ml": scaleUnambiguousSpacing() }],
			/**
			* Scroll Padding
			* @see https://tailwindcss.com/docs/scroll-padding
			*/
			"scroll-p": [{ "scroll-p": scaleUnambiguousSpacing() }],
			/**
			* Scroll Padding Inline
			* @see https://tailwindcss.com/docs/scroll-padding
			*/
			"scroll-px": [{ "scroll-px": scaleUnambiguousSpacing() }],
			/**
			* Scroll Padding Block
			* @see https://tailwindcss.com/docs/scroll-padding
			*/
			"scroll-py": [{ "scroll-py": scaleUnambiguousSpacing() }],
			/**
			* Scroll Padding Inline Start
			* @see https://tailwindcss.com/docs/scroll-padding
			*/
			"scroll-ps": [{ "scroll-ps": scaleUnambiguousSpacing() }],
			/**
			* Scroll Padding Inline End
			* @see https://tailwindcss.com/docs/scroll-padding
			*/
			"scroll-pe": [{ "scroll-pe": scaleUnambiguousSpacing() }],
			/**
			* Scroll Padding Block Start
			* @see https://tailwindcss.com/docs/scroll-padding
			*/
			"scroll-pbs": [{ "scroll-pbs": scaleUnambiguousSpacing() }],
			/**
			* Scroll Padding Block End
			* @see https://tailwindcss.com/docs/scroll-padding
			*/
			"scroll-pbe": [{ "scroll-pbe": scaleUnambiguousSpacing() }],
			/**
			* Scroll Padding Top
			* @see https://tailwindcss.com/docs/scroll-padding
			*/
			"scroll-pt": [{ "scroll-pt": scaleUnambiguousSpacing() }],
			/**
			* Scroll Padding Right
			* @see https://tailwindcss.com/docs/scroll-padding
			*/
			"scroll-pr": [{ "scroll-pr": scaleUnambiguousSpacing() }],
			/**
			* Scroll Padding Bottom
			* @see https://tailwindcss.com/docs/scroll-padding
			*/
			"scroll-pb": [{ "scroll-pb": scaleUnambiguousSpacing() }],
			/**
			* Scroll Padding Left
			* @see https://tailwindcss.com/docs/scroll-padding
			*/
			"scroll-pl": [{ "scroll-pl": scaleUnambiguousSpacing() }],
			/**
			* Scroll Snap Align
			* @see https://tailwindcss.com/docs/scroll-snap-align
			*/
			"snap-align": [{ snap: [
				"start",
				"end",
				"center",
				"align-none"
			] }],
			/**
			* Scroll Snap Stop
			* @see https://tailwindcss.com/docs/scroll-snap-stop
			*/
			"snap-stop": [{ snap: ["normal", "always"] }],
			/**
			* Scroll Snap Type
			* @see https://tailwindcss.com/docs/scroll-snap-type
			*/
			"snap-type": [{ snap: [
				"none",
				"x",
				"y",
				"both"
			] }],
			/**
			* Scroll Snap Type Strictness
			* @see https://tailwindcss.com/docs/scroll-snap-type
			*/
			"snap-strictness": [{ snap: ["mandatory", "proximity"] }],
			/**
			* Touch Action
			* @see https://tailwindcss.com/docs/touch-action
			*/
			touch: [{ touch: [
				"auto",
				"none",
				"manipulation"
			] }],
			/**
			* Touch Action X
			* @see https://tailwindcss.com/docs/touch-action
			*/
			"touch-x": [{ "touch-pan": [
				"x",
				"left",
				"right"
			] }],
			/**
			* Touch Action Y
			* @see https://tailwindcss.com/docs/touch-action
			*/
			"touch-y": [{ "touch-pan": [
				"y",
				"up",
				"down"
			] }],
			/**
			* Touch Action Pinch Zoom
			* @see https://tailwindcss.com/docs/touch-action
			*/
			"touch-pz": ["touch-pinch-zoom"],
			/**
			* User Select
			* @see https://tailwindcss.com/docs/user-select
			*/
			select: [{ select: [
				"none",
				"text",
				"all",
				"auto"
			] }],
			/**
			* Will Change
			* @see https://tailwindcss.com/docs/will-change
			*/
			"will-change": [{ "will-change": [
				"auto",
				"scroll",
				"contents",
				"transform",
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Fill
			* @see https://tailwindcss.com/docs/fill
			*/
			fill: [{ fill: ["none", ...scaleColor()] }],
			/**
			* Stroke Width
			* @see https://tailwindcss.com/docs/stroke-width
			*/
			"stroke-w": [{ stroke: [
				isNumber,
				isArbitraryVariableLength,
				isArbitraryLength,
				isArbitraryNumber
			] }],
			/**
			* Stroke
			* @see https://tailwindcss.com/docs/stroke
			*/
			stroke: [{ stroke: ["none", ...scaleColor()] }],
			/**
			* Forced Color Adjust
			* @see https://tailwindcss.com/docs/forced-color-adjust
			*/
			"forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }]
		},
		conflictingClassGroups: {
			"container-named": ["container-type"],
			overflow: ["overflow-x", "overflow-y"],
			overscroll: ["overscroll-x", "overscroll-y"],
			inset: [
				"inset-x",
				"inset-y",
				"inset-bs",
				"inset-be",
				"start",
				"end",
				"top",
				"right",
				"bottom",
				"left"
			],
			"inset-x": [
				"start",
				"end",
				"right",
				"left"
			],
			"inset-y": [
				"inset-bs",
				"inset-be",
				"top",
				"bottom"
			],
			flex: [
				"basis",
				"grow",
				"shrink"
			],
			gap: ["gap-x", "gap-y"],
			p: [
				"px",
				"py",
				"ps",
				"pe",
				"pbs",
				"pbe",
				"pt",
				"pr",
				"pb",
				"pl"
			],
			px: [
				"ps",
				"pe",
				"pr",
				"pl"
			],
			py: [
				"pbs",
				"pbe",
				"pt",
				"pb"
			],
			m: [
				"mx",
				"my",
				"ms",
				"me",
				"mbs",
				"mbe",
				"mt",
				"mr",
				"mb",
				"ml"
			],
			mx: [
				"ms",
				"me",
				"mr",
				"ml"
			],
			my: [
				"mbs",
				"mbe",
				"mt",
				"mb"
			],
			size: ["w", "h"],
			"font-size": ["leading"],
			"fvn-normal": [
				"fvn-ordinal",
				"fvn-slashed-zero",
				"fvn-figure",
				"fvn-spacing",
				"fvn-fraction"
			],
			"fvn-ordinal": ["fvn-normal"],
			"fvn-slashed-zero": ["fvn-normal"],
			"fvn-figure": ["fvn-normal"],
			"fvn-spacing": ["fvn-normal"],
			"fvn-fraction": ["fvn-normal"],
			"line-clamp": ["display", "overflow"],
			rounded: [
				"rounded-s",
				"rounded-e",
				"rounded-t",
				"rounded-r",
				"rounded-b",
				"rounded-l",
				"rounded-ss",
				"rounded-se",
				"rounded-ee",
				"rounded-es",
				"rounded-tl",
				"rounded-tr",
				"rounded-br",
				"rounded-bl"
			],
			"rounded-s": ["rounded-ss", "rounded-es"],
			"rounded-e": ["rounded-se", "rounded-ee"],
			"rounded-t": ["rounded-tl", "rounded-tr"],
			"rounded-r": ["rounded-tr", "rounded-br"],
			"rounded-b": ["rounded-br", "rounded-bl"],
			"rounded-l": ["rounded-tl", "rounded-bl"],
			"border-spacing": ["border-spacing-x", "border-spacing-y"],
			"border-w": [
				"border-w-x",
				"border-w-y",
				"border-w-s",
				"border-w-e",
				"border-w-bs",
				"border-w-be",
				"border-w-t",
				"border-w-r",
				"border-w-b",
				"border-w-l"
			],
			"border-w-x": [
				"border-w-s",
				"border-w-e",
				"border-w-r",
				"border-w-l"
			],
			"border-w-y": [
				"border-w-bs",
				"border-w-be",
				"border-w-t",
				"border-w-b"
			],
			"border-color": [
				"border-color-x",
				"border-color-y",
				"border-color-s",
				"border-color-e",
				"border-color-bs",
				"border-color-be",
				"border-color-t",
				"border-color-r",
				"border-color-b",
				"border-color-l"
			],
			"border-color-x": [
				"border-color-s",
				"border-color-e",
				"border-color-r",
				"border-color-l"
			],
			"border-color-y": [
				"border-color-bs",
				"border-color-be",
				"border-color-t",
				"border-color-b"
			],
			translate: [
				"translate-x",
				"translate-y",
				"translate-none"
			],
			"translate-none": [
				"translate",
				"translate-x",
				"translate-y",
				"translate-z"
			],
			"scroll-m": [
				"scroll-mx",
				"scroll-my",
				"scroll-ms",
				"scroll-me",
				"scroll-mbs",
				"scroll-mbe",
				"scroll-mt",
				"scroll-mr",
				"scroll-mb",
				"scroll-ml"
			],
			"scroll-mx": [
				"scroll-ms",
				"scroll-me",
				"scroll-mr",
				"scroll-ml"
			],
			"scroll-my": [
				"scroll-mbs",
				"scroll-mbe",
				"scroll-mt",
				"scroll-mb"
			],
			"scroll-p": [
				"scroll-px",
				"scroll-py",
				"scroll-ps",
				"scroll-pe",
				"scroll-pbs",
				"scroll-pbe",
				"scroll-pt",
				"scroll-pr",
				"scroll-pb",
				"scroll-pl"
			],
			"scroll-px": [
				"scroll-ps",
				"scroll-pe",
				"scroll-pr",
				"scroll-pl"
			],
			"scroll-py": [
				"scroll-pbs",
				"scroll-pbe",
				"scroll-pt",
				"scroll-pb"
			],
			touch: [
				"touch-x",
				"touch-y",
				"touch-pz"
			],
			"touch-x": ["touch"],
			"touch-y": ["touch"],
			"touch-pz": ["touch"]
		},
		conflictingClassGroupModifiers: { "font-size": ["leading"] },
		postfixLookupClassGroups: ["container-type"],
		orderSensitiveModifiers: [
			"*",
			"**",
			"after",
			"backdrop",
			"before",
			"details-content",
			"file",
			"first-letter",
			"first-line",
			"marker",
			"placeholder",
			"selection"
		]
	};
};
var twMerge = /* @__PURE__ */ createTailwindMerge(getDefaultConfig);
//#endregion
//#region lib/utils.ts
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
//#endregion
//#region app/lib/ui-accessibility.ts
/** Only keyboard focus should reveal the desktop curtain, never a pointer click. */
function revealFooterForKeyboard(root, target, curtainEnabled) {
	if (!curtainEnabled || !target.matches(":focus-visible")) return;
	if (root.getBoundingClientRect().top > 0) root.scrollIntoView({
		block: "start",
		behavior: "instant"
	});
}
function dismissWhenOutside(root, dismiss) {
	const outside = (event) => {
		if (event.target instanceof Node && !root.contains(event.target)) dismiss();
	};
	document.addEventListener("pointerdown", outside);
	document.addEventListener("focusin", outside);
	return () => {
		document.removeEventListener("pointerdown", outside);
		document.removeEventListener("focusin", outside);
	};
}
//#endregion
//#region components/ui/horizon-hero-section.tsx
var import_jsx_runtime = require_jsx_runtime();
function subscribeMotion$1(callback) {
	const media = window.matchMedia("(prefers-reduced-motion: reduce)");
	media.addEventListener("change", callback);
	return () => media.removeEventListener("change", callback);
}
var readMotion$1 = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var serverMotion$1 = () => false;
function HorizonHeroSection({ className, eyebrow = "SEAN VILLANUEVA / WEB DEVELOPER", ctaHref = "#work", ctaLabel = "Explore my project", introLines, paused, onPausedChange } = {}) {
	const instanceId = (0, import_react.useId)().replace(/[^a-zA-Z0-9_-]/g, "");
	const containerRef = (0, import_react.useRef)(null);
	const menuRef = (0, import_react.useRef)(null);
	const viewportRef = (0, import_react.useRef)(null);
	const canvasRef = (0, import_react.useRef)(null);
	const progressRef = (0, import_react.useRef)(null);
	const fillRef = (0, import_react.useRef)(null);
	const counterRef = (0, import_react.useRef)(null);
	const entranceContext = (0, import_react.useRef)(null);
	const controller = (0, import_react.useRef)(null);
	const enabledRef = (0, import_react.useRef)(true);
	const [localPaused, setLocalPaused] = (0, import_react.useState)(false);
	const [menuOpen, setMenuOpen] = (0, import_react.useState)(false);
	const reducedMotion = (0, import_react.useSyncExternalStore)(subscribeMotion$1, readMotion$1, serverMotion$1);
	const stopMotion = (paused ?? localPaused) || reducedMotion;
	(0, import_react.useEffect)(() => {
		if (!menuOpen || !menuRef.current) return;
		return dismissWhenOutside(menuRef.current, () => setMenuOpen(false));
	}, [menuOpen]);
	(0, import_react.useEffect)(() => {
		enabledRef.current = !stopMotion;
		controller.current?.setMotionEnabled(!stopMotion);
		if (stopMotion) {
			entranceContext.current?.revert();
			entranceContext.current = null;
		}
	}, [stopMotion]);
	(0, import_react.useEffect)(() => {
		const root = containerRef.current, viewport = viewportRef.current, canvas = canvasRef.current;
		if (!root || !viewport || !canvas) return;
		let cancelled = false;
		let dispose;
		Promise.all([
			import("./horizon-scene-DW9StgOL.js"),
			import("./gsap-BfhKefax.js"),
			import("./ScrollTrigger-i2zIWgJW.js")
		]).then(([sceneModule, gsapModule, triggerModule]) => {
			if (cancelled) return;
			const { gsap } = gsapModule;
			const { ScrollTrigger } = triggerModule;
			gsap.registerPlugin(ScrollTrigger);
			const scene = sceneModule.createHorizonScene(canvas, viewport, root);
			const resources = {};
			dispose = () => {
				resources.observer?.disconnect();
				resources.cancelIntro?.();
				resources.trigger?.kill();
				entranceContext.current?.revert();
				entranceContext.current = null;
				controller.current = null;
				scene?.dispose();
			};
			controller.current = scene;
			scene?.setMotionEnabled(enabledRef.current);
			let currentSection = -1;
			const updateProgress = (progress) => {
				scene?.setProgress(progress);
				if (fillRef.current) fillRef.current.style.transform = `scaleX(${progress})`;
				progressRef.current?.setAttribute("aria-valuenow", String(Math.round(progress * 100)));
				const section = getHorizonSection(progress);
				if (section !== currentSection) {
					currentSection = section;
					if (counterRef.current) counterRef.current.textContent = String(section + 1).padStart(2, "0");
					root.dataset.section = String(section);
				}
			};
			const trigger = ScrollTrigger.create({
				trigger: root,
				start: "top top",
				end: "bottom bottom",
				onUpdate: (self) => updateProgress(self.progress),
				onRefresh: (self) => updateProgress(self.progress)
			});
			resources.trigger = trigger;
			updateProgress(trigger.progress);
			const startEntrance = () => {
				if (cancelled || entranceContext.current || !enabledRef.current || readMotion$1()) return;
				entranceContext.current = gsap.context(() => {
					root.querySelectorAll(".horizon-panel").forEach((panel) => {
						const timeline = gsap.timeline({ scrollTrigger: {
							trigger: panel,
							start: "top 65%",
							once: true
						} });
						timeline.from(panel.querySelectorAll(".horizon-title-char"), {
							yPercent: 110,
							opacity: 0,
							duration: 1.15,
							stagger: .045,
							ease: "power4.out"
						});
						timeline.from(panel.querySelectorAll(".horizon-subtitle-line"), {
							y: 24,
							opacity: 0,
							duration: .8,
							stagger: .13,
							ease: "power3.out"
						}, "-=0.75");
					});
				}, root);
			};
			if (document.documentElement.classList.contains("is-intro")) {
				window.addEventListener("intro:reveal", startEntrance, { once: true });
				resources.cancelIntro = () => window.removeEventListener("intro:reveal", startEntrance);
			} else startEntrance();
			const onResize = () => trigger?.refresh();
			const resizeObserver = new ResizeObserver(onResize);
			resources.observer = resizeObserver;
			resizeObserver.observe(root);
		}).catch(() => {
			dispose?.();
			dispose = void 0;
			if (!cancelled) root.dataset.scene = "fallback";
		});
		return () => {
			cancelled = true;
			dispose?.();
		};
	}, []);
	function toggleMotion() {
		const next = !(paused ?? localPaused);
		if (onPausedChange) onPausedChange(next);
		else setLocalPaused(next);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		ref: containerRef,
		className: cn("horizon-hero relative isolate", className),
		"data-scene": "fallback",
		"data-motion": stopMotion ? "paused" : "playing",
		"aria-label": "Sean Villanueva portfolio introduction",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			ref: viewportRef,
			className: "horizon-viewport",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "horizon-fallback",
					"aria-hidden": "true",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
					ref: canvasRef,
					className: "horizon-canvas",
					"aria-hidden": "true"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "horizon-vignette",
					"aria-hidden": "true"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "horizon-meta",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "WEB DEVELOPMENT" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "BULACAN, PHILIPPINES" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					ref: menuRef,
					className: "horizon-side-menu",
					onKeyDown: (event) => {
						if (event.key === "Escape" && menuOpen) {
							setMenuOpen(false);
							menuRef.current?.querySelector("button")?.focus();
						}
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "horizon-menu-button",
							"aria-label": menuOpen ? "Close scene navigation" : "Open scene navigation",
							"aria-expanded": menuOpen,
							"aria-controls": `${instanceId}-menu`,
							onClick: () => setMenuOpen(!menuOpen),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "horizon-vertical-text",
							"aria-hidden": "true",
							children: "PORTFOLIO"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
							id: `${instanceId}-menu`,
							className: "horizon-scene-menu",
							"aria-label": "Portfolio sections",
							hidden: !menuOpen,
							children: horizonSections.map((section, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: `#${instanceId}-scene-${index}`,
								onClick: () => setMenuOpen(false),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", index + 1] }),
									section.title,
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
										size: 14,
										"aria-hidden": "true",
										focusable: "false"
									})
								]
							}, section.title))
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "horizon-bottom",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "horizon-scroll-progress",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "horizon-scroll-label",
								children: "SCROLL TO EXPLORE"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								ref: progressRef,
								className: "horizon-progress-track",
								role: "progressbar",
								"aria-label": "Journey scroll progress",
								"aria-valuemin": 0,
								"aria-valuemax": 100,
								"aria-valuenow": 0,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									ref: fillRef,
									className: "horizon-progress-fill"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "horizon-section-counter",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									ref: counterRef,
									children: "01"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: " / 03" })]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "horizon-motion-button",
						onClick: toggleMotion,
						disabled: reducedMotion,
						"aria-pressed": stopMotion,
						"aria-label": reducedMotion ? "Animation disabled by your reduced motion preference" : stopMotion ? "Play animation" : "Pause animation",
						children: [stopMotion ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
							size: 14,
							"aria-hidden": "true",
							focusable: "false"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, {
							size: 14,
							"aria-hidden": "true",
							focusable: "false"
						}), stopMotion ? "Motion paused" : "Pause motion"]
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "horizon-panels",
			children: horizonSections.map((section, index) => {
				const Heading = index === 0 ? "h1" : "h2";
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: `${instanceId}-scene-${index}`,
					className: "horizon-panel",
					"aria-labelledby": `${instanceId}-title-${index}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "horizon-panel-content",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "horizon-eyebrow",
								children: index === 0 ? eyebrow : section.eyebrow
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "horizon-title-mask",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heading, {
									id: `${instanceId}-title-${index}`,
									className: "horizon-title",
									"aria-label": section.title,
									children: section.title.split("").map((char, i, all) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: i >= Math.ceil(all.length / 2) ? "horizon-title-char is-outline" : "horizon-title-char",
										"aria-hidden": "true",
										children: char
									}, i))
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "horizon-subtitle",
								children: (index === 0 && introLines ? introLines : section.lines).map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "horizon-subtitle-line",
									children: line
								}, line))
							}),
							index === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								className: "horizon-cta",
								href: ctaHref,
								children: [ctaLabel, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
									size: 19,
									"aria-hidden": "true",
									focusable: "false"
								})]
							}),
							index === 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								className: "horizon-cta",
								href: ctaHref,
								children: ["View Pharxmaco project", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, {
									size: 19,
									"aria-hidden": "true",
									focusable: "false"
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "horizon-scene-note",
						"aria-hidden": "true",
						children: [
							"0",
							index + 1,
							" — ",
							section.note
						]
					})]
				}, section.title);
			})
		})]
	});
}
var Component = HorizonHeroSection;
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/arrow-up.mjs
/**
* @license lucide-react v1.46.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var __iconData$20 = {
	name: "arrow-up",
	size: 24,
	node: [["path", {
		d: "m5 12 7-7 7 7",
		key: "hav0vg"
	}], ["path", {
		d: "M12 19V5",
		key: "x0mq9r"
	}]]
};
__iconData$20.node;
var ArrowUp = createLucideIcon(__iconData$20);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/check.mjs
/**
* @license lucide-react v1.46.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var __iconData$19 = {
	name: "check",
	size: 24,
	node: [["path", {
		d: "M20 6 9 17l-5-5",
		key: "1gmf2c"
	}]]
};
__iconData$19.node;
var Check = createLucideIcon(__iconData$19);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/copy.mjs
/**
* @license lucide-react v1.46.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var __iconData$18 = {
	name: "copy",
	size: 24,
	node: [["rect", {
		width: "14",
		height: "14",
		x: "8",
		y: "8",
		rx: "2",
		ry: "2",
		key: "17jyea"
	}], ["path", {
		d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",
		key: "zix9uf"
	}]]
};
__iconData$18.node;
var Copy = createLucideIcon(__iconData$18);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/file-text.mjs
/**
* @license lucide-react v1.46.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var __iconData$17 = {
	name: "file-text",
	size: 24,
	node: [
		["path", {
			d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
			key: "1oefj6"
		}],
		["path", {
			d: "M14 2v5a1 1 0 0 0 1 1h5",
			key: "wfsgrz"
		}],
		["path", {
			d: "M10 9H8",
			key: "b1mrlr"
		}],
		["path", {
			d: "M16 13H8",
			key: "t4e002"
		}],
		["path", {
			d: "M16 17H8",
			key: "z1uh3a"
		}]
	]
};
__iconData$17.node;
var FileText = createLucideIcon(__iconData$17);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/heart.mjs
/**
* @license lucide-react v1.46.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var __iconData$16 = {
	name: "heart",
	size: 24,
	node: [["path", {
		d: "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",
		key: "mvr1a0"
	}]]
};
__iconData$16.node;
var Heart = createLucideIcon(__iconData$16);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/mail.mjs
/**
* @license lucide-react v1.46.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var __iconData$15 = {
	name: "mail",
	size: 24,
	node: [["path", {
		d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",
		key: "132q7q"
	}], ["rect", {
		x: "2",
		y: "4",
		width: "20",
		height: "16",
		rx: "2",
		key: "izxlao"
	}]]
};
__iconData$15.node;
var Mail = createLucideIcon(__iconData$15);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/map-pin.mjs
/**
* @license lucide-react v1.46.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var __iconData$14 = {
	name: "map-pin",
	size: 24,
	node: [["path", {
		d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
		key: "1r0f0z"
	}], ["circle", {
		cx: "12",
		cy: "10",
		r: "3",
		key: "ilqhr7"
	}]]
};
__iconData$14.node;
var MapPin = createLucideIcon(__iconData$14);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/phone.mjs
/**
* @license lucide-react v1.46.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var __iconData$13 = {
	name: "phone",
	size: 24,
	node: [["path", {
		d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",
		key: "9njp5v"
	}]]
};
__iconData$13.node;
var Phone = createLucideIcon(__iconData$13);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/sparkle.mjs
/**
* @license lucide-react v1.46.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var __iconData$12 = {
	name: "sparkle",
	size: 24,
	node: [["path", {
		d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
		key: "1s2grr"
	}]]
};
__iconData$12.node;
var Sparkle = createLucideIcon(__iconData$12);
//#endregion
//#region app/lib/contact-links.ts
/** Browser-based compose avoids relying on an installed mailto handler. */
function getGmailComposeHref(email) {
	const url = new URL("https://mail.google.com/mail/");
	url.searchParams.set("view", "cm");
	url.searchParams.set("fs", "1");
	url.searchParams.set("to", email);
	return url.href;
}
//#endregion
//#region components/ui/motion-footer.tsx
var MagneticButton = import_react.forwardRef(function MagneticButton(props, forwardedRef) {
	const ref = (node) => {
		if (typeof forwardedRef === "function") return forwardedRef(node);
		if (forwardedRef) forwardedRef.current = node;
	};
	if (props.as === "a") {
		const { as: Tag, className, children, ...rest } = props;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, {
			ref,
			className: cn("footer-glass-pill", className),
			"data-magnetic": true,
			...rest,
			children
		});
	}
	const { as: Tag = "button", className, children, type = "button", ...rest } = props;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, {
		ref,
		type,
		className: cn("footer-glass-pill", className),
		"data-magnetic": true,
		...rest,
		children
	});
});
function subscribeMotion(callback) {
	const media = window.matchMedia("(prefers-reduced-motion: reduce)");
	media.addEventListener("change", callback);
	return () => media.removeEventListener("change", callback);
}
var readMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var serverMotion = () => false;
var specialties = [
	"PHP & CodeIgniter",
	"MySQL",
	"Front-end development",
	"Back-end development"
];
function CinematicFooter({ className, id = "contact", name = "Sean Villanueva", email = "villanuevasean0918@gmail.com", phone, phoneHref, location, resumeHref, description = "Let’s turn that “what if” into something real.", workHref = "#work", aboutHref = "#about", topHref = "#top", paused, onPausedChange } = {}) {
	const wrapperRef = import_react.useRef(null);
	const headingId = import_react.useId();
	const [localPaused, setLocalPaused] = import_react.useState(false);
	const [copied, setCopied] = import_react.useState(false);
	const [copyError, setCopyError] = import_react.useState(false);
	const copyTimer = import_react.useRef(null);
	const mounted = import_react.useRef(false);
	const reducedMotion = import_react.useSyncExternalStore(subscribeMotion, readMotion, serverMotion);
	const stopMotion = (paused ?? localPaused) || reducedMotion;
	const orbitIcons = [
		Mail,
		phone ? Phone : null,
		resumeHref ? FileText : null,
		location ? MapPin : null
	].filter((Icon) => Icon !== null);
	import_react.useEffect(() => {
		mounted.current = true;
		return () => {
			mounted.current = false;
			if (copyTimer.current) clearTimeout(copyTimer.current);
		};
	}, []);
	import_react.useEffect(() => {
		const container = wrapperRef.current;
		if (!container || stopMotion) return;
		const root = container;
		let disposed = false;
		let initialized = false;
		let cleanup;
		let visible = false;
		const syncVisibility = () => {
			root.dataset.active = String(visible && !document.hidden);
		};
		async function initialize() {
			if (initialized) return;
			initialized = true;
			try {
				const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("./gsap-BfhKefax.js"), import("./ScrollTrigger-i2zIWgJW.js")]);
				if (disposed) return;
				gsap.registerPlugin(ScrollTrigger);
				const listeners = [];
				const context = gsap.context(() => {
					const media = gsap.matchMedia();
					media.add("(min-width: 801px) and (min-height: 871px) and (prefers-reduced-motion: no-preference)", () => {
						gsap.fromTo(root.querySelector(".footer-giant-bg-text"), {
							y: 70,
							scale: .92
						}, {
							y: 0,
							scale: 1,
							ease: "none",
							scrollTrigger: {
								trigger: root,
								start: "top bottom",
								end: "bottom bottom",
								scrub: true
							}
						});
						gsap.from(root.querySelector(".footer-center"), {
							y: 36,
							ease: "none",
							scrollTrigger: {
								trigger: root,
								start: "top bottom",
								end: "top 20%",
								scrub: true
							}
						});
					});
					media.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
						const remove = [];
						root.querySelectorAll("[data-magnetic]").forEach((element) => {
							const moveX = gsap.quickTo(element, "x", {
								duration: .3,
								ease: "power2.out"
							});
							const moveY = gsap.quickTo(element, "y", {
								duration: .3,
								ease: "power2.out"
							});
							let bounds;
							const enter = () => {
								bounds = element.getBoundingClientRect();
							};
							const move = (event) => {
								if (!bounds || event.pointerType !== "mouse") return;
								moveX(Math.max(-8, Math.min(8, (event.clientX - bounds.left - bounds.width / 2) * .12)));
								moveY(Math.max(-6, Math.min(6, (event.clientY - bounds.top - bounds.height / 2) * .12)));
							};
							const leave = () => {
								if (!bounds) return;
								bounds = void 0;
								moveX(0);
								moveY(0);
							};
							element.addEventListener("pointerenter", enter);
							element.addEventListener("pointermove", move);
							element.addEventListener("pointerleave", leave);
							element.addEventListener("focus", leave);
							window.addEventListener("scroll", leave, { passive: true });
							remove.push(() => {
								element.removeEventListener("pointerenter", enter);
								element.removeEventListener("pointermove", move);
								element.removeEventListener("pointerleave", leave);
								element.removeEventListener("focus", leave);
								window.removeEventListener("scroll", leave);
							});
						});
						return () => remove.forEach((fn) => fn());
					});
					listeners.push(() => media.revert());
				}, root);
				cleanup = () => {
					listeners.forEach((fn) => fn());
					context.revert();
				};
			} catch {
				cleanup?.();
			}
		}
		const observer = new IntersectionObserver((entries) => {
			visible = entries[0]?.isIntersecting ?? false;
			syncVisibility();
			if (visible) initialize();
		});
		observer.observe(root);
		document.addEventListener("visibilitychange", syncVisibility);
		return () => {
			disposed = true;
			root.dataset.active = "false";
			observer.disconnect();
			document.removeEventListener("visibilitychange", syncVisibility);
			cleanup?.();
		};
	}, [stopMotion]);
	async function copyEmail() {
		try {
			await navigator.clipboard.writeText(email);
			if (!mounted.current) return;
			setCopied(true);
			setCopyError(false);
			if (copyTimer.current) clearTimeout(copyTimer.current);
			copyTimer.current = setTimeout(() => setCopied(false), 3e3);
		} catch {
			if (mounted.current) {
				setCopied(false);
				setCopyError(true);
			}
		}
	}
	function toggleMotion() {
		const next = !(paused ?? localPaused);
		if (onPausedChange) onPausedChange(next);
		else setLocalPaused(next);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref: wrapperRef,
		id,
		className: cn("cinematic-footer-wrapper", (phone || location) && "has-profile-details", className),
		"data-motion": stopMotion ? "paused" : "playing",
		"data-active": "false",
		onFocusCapture: (event) => {
			const root = wrapperRef.current;
			if (root) revealFooterForKeyboard(root, event.target, !reducedMotion && window.matchMedia("(min-width: 801px) and (min-height: 871px)").matches);
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
			className: "cinematic-footer",
			"aria-labelledby": headingId,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "footer-aurora",
					"aria-hidden": "true"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "footer-bg-grid",
					"aria-hidden": "true"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "footer-giant-bg-text",
					"aria-hidden": "true",
					children: name.split(" ")[0].toUpperCase()
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "footer-marquee",
					"aria-hidden": "true",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "footer-marquee-track",
						children: [0, 1].map((copy) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "footer-marquee-group",
							children: specialties.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkle, {
								className: "footer-marquee-star",
								size: 18,
								fill: "currentColor",
								strokeWidth: 0,
								"aria-hidden": "true",
								focusable: "false"
							})] }, item))
						}, copy))
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "footer-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "footer-headline",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "footer-portal",
									"aria-hidden": "true",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "portal-halo" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "portal-ring" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "portal-core" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "portal-orbit",
											children: orbitIcons.map((Icon, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "portal-chip",
												style: { "--a": `${Math.round(35 + index * 360 / orbitIcons.length)}deg` },
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { size: 18 }) })
											}, index))
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "footer-eyebrow",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), " OPEN TO CONVERSATIONS"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									id: headingId,
									className: "footer-text-glow",
									children: [
										"Have something",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
										"in ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "mind?" })
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "footer-description",
							children: description
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "footer-primary-links",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MagneticButton, {
								as: "a",
								href: getGmailComposeHref(email),
								target: "_blank",
								rel: "noopener noreferrer",
								className: "footer-primary",
								children: [
									"Email me in Gmail ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
										size: 21,
										"aria-hidden": "true"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "sr-only",
										children: " (opens in a new tab)"
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MagneticButton, {
								as: "a",
								href: workHref,
								children: ["Explore my work ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
									size: 19,
									"aria-hidden": "true"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "footer-email-row",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								className: "footer-email-link",
								href: getGmailComposeHref(email),
								target: "_blank",
								rel: "noopener noreferrer",
								title: "Compose an email in Gmail",
								children: [email, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "sr-only",
									children: " (opens Gmail in a new tab)"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: copyEmail,
								"aria-label": "Copy email address",
								title: "Copy email address",
								children: copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
									size: 18,
									"aria-hidden": "true"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
									size: 18,
									"aria-hidden": "true"
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "footer-copy-status",
							role: "status",
							children: copied ? "Email copied. Talk soon!" : copyError ? "Please select and copy the email address above." : ""
						}),
						(phone || location) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "footer-contact-details",
							children: [phone && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: phoneHref ?? `tel:${phone}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {
									size: 14,
									"aria-hidden": "true"
								}), phone]
							}), location && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
								size: 14,
								"aria-hidden": "true"
							}), location] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
							className: "footer-secondary-links",
							"aria-label": "Footer navigation",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MagneticButton, {
									as: "a",
									href: `mailto:${email}`,
									children: "Use email app"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MagneticButton, {
									as: "a",
									href: aboutHref,
									children: "About me"
								}),
								resumeHref && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MagneticButton, {
									as: "a",
									href: resumeHref,
									download: true,
									children: "Download résumé"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MagneticButton, {
									onClick: toggleMotion,
									disabled: reducedMotion,
									"aria-pressed": stopMotion,
									"aria-label": reducedMotion ? "Animation disabled by your reduced motion preference" : stopMotion ? "Resume site motion" : "Pause site motion",
									children: [stopMotion ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
										size: 14,
										"aria-hidden": "true"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, {
										size: 14,
										"aria-hidden": "true"
									}), stopMotion ? "Motion paused" : "Pause motion"]
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "footer-credits",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"© ",
							(/* @__PURE__ */ new Date()).getFullYear(),
							" ",
							name,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Web developer. Always curious." })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "footer-crafted",
							children: [
								"Crafted with ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {
									size: 15,
									className: "footer-heart",
									"aria-hidden": "true"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "sr-only",
									children: "care"
								}),
								" by ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: name.split(" ")[0] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MagneticButton, {
							as: "a",
							href: topHref,
							className: "footer-back-top",
							"aria-label": "Back to top",
							onClick: (event) => {
								if (topHref !== "#top" || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
								document.getElementById("top")?.focus({ preventScroll: true });
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, {
								size: 21,
								"aria-hidden": "true"
							})
						})
					]
				})
			]
		})
	});
}
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/arrow-down-to-line.mjs
/**
* @license lucide-react v1.46.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var __iconData$11 = {
	name: "arrow-down-to-line",
	size: 24,
	node: [
		["path", {
			d: "M12 17V3",
			key: "1cwfxf"
		}],
		["path", {
			d: "m6 11 6 6 6-6",
			key: "12ii2o"
		}],
		["path", {
			d: "M19 21H5",
			key: "150jfl"
		}]
	]
};
__iconData$11.node;
var ArrowDownToLine = createLucideIcon(__iconData$11);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/chevron-down.mjs
/**
* @license lucide-react v1.46.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var __iconData$10 = {
	name: "chevron-down",
	size: 24,
	node: [["path", {
		d: "m6 9 6 6 6-6",
		key: "qrunsl"
	}]]
};
__iconData$10.node;
var ChevronDown = createLucideIcon(__iconData$10);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/arrow-down-left.mjs
/**
* @license lucide-react v1.46.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var __iconData$9 = {
	name: "arrow-down-left",
	size: 24,
	node: [["path", {
		d: "M17 7 7 17",
		key: "15tmo1"
	}], ["path", {
		d: "M17 17H7V7",
		key: "1org7z"
	}]]
};
__iconData$9.node;
var ArrowDownLeft = createLucideIcon(__iconData$9);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/boxes.mjs
/**
* @license lucide-react v1.46.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var __iconData$8 = {
	name: "boxes",
	size: 24,
	node: [
		["path", {
			d: "M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z",
			key: "lc1i9w"
		}],
		["path", {
			d: "m7 16.5-4.74-2.85",
			key: "1o9zyk"
		}],
		["path", {
			d: "m7 16.5 5-3",
			key: "va8pkn"
		}],
		["path", {
			d: "M7 16.5v5.17",
			key: "jnp8gn"
		}],
		["path", {
			d: "M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z",
			key: "8zsnat"
		}],
		["path", {
			d: "m17 16.5-5-3",
			key: "8arw3v"
		}],
		["path", {
			d: "m17 16.5 4.74-2.85",
			key: "8rfmw"
		}],
		["path", {
			d: "M17 16.5v5.17",
			key: "k6z78m"
		}],
		["path", {
			d: "M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z",
			key: "1xygjf"
		}],
		["path", {
			d: "M12 8 7.26 5.15",
			key: "1vbdud"
		}],
		["path", {
			d: "m12 8 4.74-2.85",
			key: "3rx089"
		}],
		["path", {
			d: "M12 13.5V8",
			key: "1io7kd"
		}]
	]
};
__iconData$8.node;
var Boxes = createLucideIcon(__iconData$8);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/rotate-ccw-clock.mjs
/**
* @license lucide-react v1.46.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var __iconData$7 = {
	name: "rotate-ccw-clock",
	size: 24,
	node: [
		["path", {
			d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",
			key: "1357e3"
		}],
		["path", {
			d: "M3 3v5h5",
			key: "1xhq8a"
		}],
		["path", {
			d: "M12 7v5l4 2",
			key: "1fdv2h"
		}]
	],
	aliases: ["history"]
};
__iconData$7.node;
var RotateCcwClock = createLucideIcon(__iconData$7);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/package.mjs
/**
* @license lucide-react v1.46.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var __iconData$6 = {
	name: "package",
	size: 24,
	node: [
		["path", {
			d: "M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",
			key: "1a0edw"
		}],
		["path", {
			d: "M12 22V12",
			key: "d0xqtd"
		}],
		["polyline", {
			points: "3.29 7 12 12 20.71 7",
			key: "ousv84"
		}],
		["path", {
			d: "m7.5 4.27 9 5.15",
			key: "1c824w"
		}]
	]
};
__iconData$6.node;
var Package = createLucideIcon(__iconData$6);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/pill.mjs
/**
* @license lucide-react v1.46.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var __iconData$5 = {
	name: "pill",
	size: 24,
	node: [["path", {
		d: "m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z",
		key: "wa1lgi"
	}], ["path", {
		d: "m8.5 8.5 7 7",
		key: "rvfmvr"
	}]]
};
__iconData$5.node;
var Pill = createLucideIcon(__iconData$5);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/plus.mjs
/**
* @license lucide-react v1.46.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var __iconData$4 = {
	name: "plus",
	size: 24,
	node: [["path", {
		d: "M5 12h14",
		key: "1ays0h"
	}], ["path", {
		d: "M12 5v14",
		key: "s699le"
	}]]
};
__iconData$4.node;
var Plus = createLucideIcon(__iconData$4);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/search.mjs
/**
* @license lucide-react v1.46.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var __iconData$3 = {
	name: "search",
	size: 24,
	node: [["path", {
		d: "m21 21-4.34-4.34",
		key: "14j7rj"
	}], ["circle", {
		cx: "11",
		cy: "11",
		r: "8",
		key: "4ej97u"
	}]]
};
__iconData$3.node;
var Search = createLucideIcon(__iconData$3);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/shield-check.mjs
/**
* @license lucide-react v1.46.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var __iconData$2 = {
	name: "shield-check",
	size: 24,
	node: [["path", {
		d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
		key: "oel41y"
	}], ["path", {
		d: "m9 12 2 2 4-4",
		key: "dzmm74"
	}]]
};
__iconData$2.node;
var ShieldCheck = createLucideIcon(__iconData$2);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/shopping-cart.mjs
/**
* @license lucide-react v1.46.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var __iconData$1 = {
	name: "shopping-cart",
	size: 24,
	node: [
		["path", {
			d: "m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18",
			key: "uebgi3"
		}],
		["path", {
			d: "M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25",
			key: "1j7c9p"
		}],
		["circle", {
			cx: "18",
			cy: "20",
			r: "2",
			key: "t9985n"
		}],
		["circle", {
			cx: "8",
			cy: "20",
			r: "2",
			key: "ckkr5m"
		}]
	]
};
__iconData$1.node;
var ShoppingCart = createLucideIcon(__iconData$1);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/sliders-horizontal.mjs
/**
* @license lucide-react v1.46.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var __iconData = {
	name: "sliders-horizontal",
	size: 24,
	node: [
		["path", {
			d: "M10 5H3",
			key: "1qgfaw"
		}],
		["path", {
			d: "M12 19H3",
			key: "yhmn1j"
		}],
		["path", {
			d: "M14 3v4",
			key: "1sua03"
		}],
		["path", {
			d: "M16 17v4",
			key: "1q0r14"
		}],
		["path", {
			d: "M21 12h-9",
			key: "1o4lsq"
		}],
		["path", {
			d: "M21 19h-5",
			key: "1rlt1p"
		}],
		["path", {
			d: "M21 5h-7",
			key: "1oszz2"
		}],
		["path", {
			d: "M8 10v4",
			key: "tgpxqk"
		}],
		["path", {
			d: "M8 12H3",
			key: "a7s4jb"
		}]
	]
};
__iconData.node;
var SlidersHorizontal = createLucideIcon(__iconData);
//#endregion
//#region components/ui/pharmacy-preview.tsx
var projectChapters = [
	{
		id: "pos",
		title: "Point of sale",
		caption: "From cart to recorded sale.",
		description: "I contributed to the point-of-sale screen and saving sales transactions to the MySQL database."
	},
	{
		id: "inventory",
		title: "Inventory",
		caption: "Stock that keeps up with sales.",
		description: "My inventory work includes records and automatic stock updates as items are sold."
	},
	{
		id: "history",
		title: "Transaction history",
		caption: "A clear record of what happened.",
		description: "I contributed to transaction history, including return and refund processing."
	}
];
var medicines = [
	{
		name: "Paracetamol",
		line: "Paracetamol 500 mg",
		dose: "500 mg",
		stock: 120,
		price: "3.50",
		cents: 350,
		category: "Pain relief"
	},
	{
		name: "Vitamin C",
		line: "Vitamin C 500 mg",
		dose: "500 mg",
		stock: 85,
		price: "5.00",
		cents: 500,
		category: "Vitamins"
	},
	{
		name: "Amoxicillin",
		line: "Amoxicillin 500 mg",
		dose: "500 mg",
		stock: 42,
		price: "12.00",
		cents: 1200,
		category: "Antibiotics"
	},
	{
		name: "Cetirizine",
		line: "Cetirizine 10 mg",
		dose: "10 mg",
		stock: 60,
		price: "8.50",
		cents: 850,
		category: "Allergy relief"
	},
	{
		name: "Mefenamic Acid",
		line: "Mefenamic Acid",
		dose: "500 mg",
		stock: 37,
		price: "6.00",
		cents: 600,
		category: "Pain relief"
	},
	{
		name: "Salbutamol",
		line: "Salbutamol 100 mcg",
		dose: "100 mcg",
		stock: 25,
		price: "180.00",
		cents: 18e3,
		category: "Respiratory"
	}
];
var navigation = [
	{
		id: "pos",
		label: "Point of sale",
		Icon: ShoppingCart
	},
	{
		id: "inventory",
		label: "Inventory",
		Icon: Boxes
	},
	{
		id: "history",
		label: "Transactions",
		Icon: RotateCcwClock
	}
];
var money = (cents) => `₱ ${(cents / 100).toFixed(2)}`;
var useIsoLayoutEffect = typeof window === "undefined" ? import_react.useEffect : import_react.useLayoutEffect;
/** index -1 is the resting screen: identical to the original static illustration. */
function useDemo(frames, rest, play, hold) {
	const last = frames.length - 1;
	const [state, setState] = (0, import_react.useState)({
		index: -1,
		cycle: 0
	});
	useIsoLayoutEffect(() => {
		if (play) setState((previous) => ({
			index: 0,
			cycle: previous.cycle + 1
		}));
		else setState((previous) => previous.index === -1 ? previous : {
			index: -1,
			cycle: previous.cycle
		});
	}, [play]);
	(0, import_react.useEffect)(() => {
		if (!play || hold || state.index < 0) return;
		const timer = window.setTimeout(() => {
			setState((previous) => previous.index >= last ? {
				index: 0,
				cycle: previous.cycle + 1
			} : {
				index: previous.index + 1,
				cycle: previous.cycle
			});
		}, frames[Math.min(state.index, last)].hold);
		return () => window.clearTimeout(timer);
	}, [
		play,
		hold,
		state.index,
		last,
		frames
	]);
	return {
		index: state.index,
		cycle: state.cycle,
		frame: state.index < 0 ? rest : frames[Math.min(state.index, last)]
	};
}
/** Counts up to a value; going down (a reset) jumps instead of counting backwards. */
function useCountUp(target, animate, duration = 520) {
	const [shown, setShown] = (0, import_react.useState)(target);
	const shownRef = (0, import_react.useRef)(target);
	(0, import_react.useEffect)(() => {
		if (!animate || target <= shownRef.current) {
			shownRef.current = target;
			setShown(target);
			return;
		}
		const from = shownRef.current;
		const start = performance.now();
		let frame = 0;
		const step = (now) => {
			const t = Math.min(1, (now - start) / duration);
			const value = Math.round(from + (target - from) * (1 - Math.pow(1 - t, 3)));
			shownRef.current = value;
			setShown(value);
			if (t < 1) frame = requestAnimationFrame(step);
		};
		frame = requestAnimationFrame(step);
		return () => cancelAnimationFrame(frame);
	}, [
		target,
		animate,
		duration
	]);
	return shown;
}
/** A pointer that glides to named targets inside the preview. */
function useCursor(innerRef, target, step) {
	const targets = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const [cursor, setCursor] = (0, import_react.useState)({
		x: 0,
		y: 0,
		visible: false,
		instant: true
	});
	const seen = (0, import_react.useRef)(false);
	const register = (0, import_react.useCallback)((id) => (node) => {
		if (node) targets.current.set(id, node);
		else targets.current.delete(id);
	}, []);
	useIsoLayoutEffect(() => {
		const inner = innerRef.current;
		const node = target ? targets.current.get(target) : void 0;
		if (!inner || !node) {
			setCursor((previous) => ({
				...previous,
				visible: false,
				instant: false
			}));
			return;
		}
		const box = node.getBoundingClientRect();
		if (box.width === 0) {
			setCursor((previous) => ({
				...previous,
				visible: false,
				instant: false
			}));
			return;
		}
		const base = inner.getBoundingClientRect();
		const x = box.left - base.left + box.width * .55;
		const y = box.top - base.top + box.height * .55;
		if (!seen.current) {
			seen.current = true;
			setCursor({
				x: x + 70,
				y: y + 90,
				visible: false,
				instant: true
			});
			const frame = requestAnimationFrame(() => setCursor({
				x,
				y,
				visible: true,
				instant: false
			}));
			return () => cancelAnimationFrame(frame);
		}
		setCursor({
			x,
			y,
			visible: true,
			instant: false
		});
	}, [
		innerRef,
		target,
		step
	]);
	return {
		register,
		cursor
	};
}
function Cursor({ cursor, pressing }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "app-cursor",
		"data-visible": cursor.visible,
		"data-instant": cursor.instant,
		style: { transform: `translate3d(${cursor.x}px, ${cursor.y}px, 0)` },
		"aria-hidden": "true",
		children: [pressing > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: "app-cursor-ring" }, pressing), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
			width: "17",
			height: "21",
			viewBox: "0 0 17 21",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M1.5 1.2 1.5 16.2 5.4 12.6 8.1 19.2 11 18 8.3 11.5 13.8 11.3Z" })
		})]
	});
}
var posScript = [
	{ hold: 1e3 },
	{
		target: "add-0",
		hold: 800
	},
	{
		target: "add-0",
		add: 0,
		hold: 850
	},
	{
		target: "add-0",
		add: 0,
		hold: 850
	},
	{
		target: "add-1",
		hold: 800
	},
	{
		target: "add-1",
		add: 1,
		hold: 850
	},
	{
		target: "add-4",
		hold: 800
	},
	{
		target: "add-4",
		add: 4,
		hold: 1e3
	},
	{
		target: "complete",
		hold: 850
	},
	{
		target: "complete",
		phase: "recording",
		hold: 1e3
	},
	{
		target: null,
		phase: "done",
		hold: 3600
	}
];
var posFrames = (() => {
	const frames = [];
	let qty = [
		0,
		0,
		0,
		0,
		0,
		0
	], order = [], press = 0, phase = "shopping";
	for (const step of posScript) {
		if (step.add !== void 0) {
			qty = qty.map((value, i) => i === step.add ? value + 1 : value);
			if (!order.includes(step.add)) order = [...order, step.add];
			press += 1;
		}
		if (step.target === "complete" && step.phase) press += 1;
		if (step.phase) phase = step.phase;
		frames.push({
			hold: step.hold,
			qty,
			order,
			target: step.target ?? null,
			press,
			phase
		});
	}
	return frames;
})();
var posRest = {
	...posFrames[posFrames.length - 2],
	hold: 0,
	target: null,
	press: 0,
	phase: "shopping"
};
function PointOfSale({ frame, register, motion }) {
	const { qty, order, phase } = frame;
	const total = qty.reduce((sum, count, i) => sum + count * medicines[i].cents, 0);
	const shownTotal = useCountUp(total, motion);
	const units = qty.reduce((sum, count) => sum + count, 0);
	const items = order.length;
	const sold = phase === "done";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "app-pos-layout",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "app-catalog",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h5", { children: ["Products ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sample catalogue" })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "app-category-list",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "is-selected",
							children: "All"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pain relief" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Vitamins" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Other" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "app-products",
					children: medicines.map((medicine, index) => {
						const stock = medicine.stock - (sold ? qty[index] : 0);
						const hot = motion && isPressFrame(frame, index);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "app-product-row",
							"data-hot": hot || void 0,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "app-medicine-mark",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
										size: 19,
										strokeWidth: 1.4
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "app-product-name",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: medicine.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: medicine.dose })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "app-stock",
									children: ["In stock: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: sold && qty[index] > 0 ? "app-stock-num is-changed" : "app-stock-num",
										children: stock
									}, stock)]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("b", {
									className: "app-price",
									children: ["₱ ", medicine.price]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "app-add",
									ref: register(`add-${index}`),
									"data-hot": hot || void 0,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "app-add-label",
										children: "Add"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "app-add-label is-done",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
											size: 11,
											strokeWidth: 2.4
										}), " Added"]
									})]
								})
							]
						}, medicine.name);
					})
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "app-order",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h5", { children: ["Current order ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "app-cart-icon",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingCart, { size: 15 }), units > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: units }, units)]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "app-order-lines",
					children: [order.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "app-empty",
						children: "Tap Add to start an order"
					}), order.map((index) => {
						const medicine = medicines[index];
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "app-order-line",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [medicine.line, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
								qty[index],
								" × ₱",
								medicine.price
							] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {
								className: "app-tick",
								children: money(qty[index] * medicine.cents)
							}, qty[index])]
						}, medicine.name);
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "app-order-total",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Total ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
						items,
						" ",
						items === 1 ? "item" : "items",
						" · ",
						units,
						" ",
						units === 1 ? "unit" : "units"
					] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
						"data-counting": motion && shownTotal !== total || void 0,
						children: money(shownTotal)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "app-complete",
					ref: register("complete"),
					"data-phase": phase,
					"data-empty": items === 0 || void 0,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "app-complete-label",
							children: ["Complete transaction ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 16 })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "app-complete-label is-recording",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: "app-spinner" }), " Recording sale…"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "app-complete-label is-done",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
								size: 15,
								strokeWidth: 2.4
							}), " Sale #0048 recorded"]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "app-preview-only",
					children: "Interface preview only"
				})
			]
		})]
	});
}
function isPressFrame(frame, index) {
	const at = posFrames.indexOf(frame);
	return at > 0 && frame.qty[index] > posFrames[at - 1].qty[index];
}
var sale = {
	0: 2,
	1: 1,
	4: 1
};
var invRest = {
	hold: 0,
	applied: 4,
	banner: false
};
var invFrames = [
	{
		hold: 1100,
		applied: 0,
		banner: false
	},
	{
		hold: 900,
		applied: 1,
		banner: true
	},
	{
		hold: 900,
		applied: 2,
		banner: true
	},
	{
		hold: 1300,
		applied: 3,
		banner: true
	},
	{
		hold: 3400,
		applied: 4,
		banner: true
	}
];
var saleRows = [
	0,
	1,
	4
];
function Inventory({ frame, motion }) {
	const settled = !motion ? 4 : frame.applied;
	const applied = (index) => {
		const at = saleRows.indexOf(index);
		return at !== -1 && at < Math.min(settled, 3);
	};
	const finished = settled >= 4;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "app-ledger",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "app-ledger-title",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Stock management" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", { children: "Inventory" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "app-outline-action",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 14 }), " Product"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "app-ledger-tools",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "app-filter",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { size: 14 }), " All products"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "app-ledger-status",
					children: motion && frame.banner ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "app-sale-chip",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}), " Sale #0048 · 4 units"]
					}, "chip") : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sample stock records" })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "app-table-wrap",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "app-table",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Product" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Category" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "In stock" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Status" })
					] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: medicines.map((medicine, index) => {
						const low = index === 5;
						const sold = sale[index] ?? 0;
						const value = low ? 8 : motion && !applied(index) && sold ? medicine.stock + sold : medicine.stock;
						const justApplied = motion && applied(index) && saleRows.indexOf(index) === Math.min(settled, 3) - 1 && settled <= 3;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							"data-flash": justApplied || void 0,
							"data-low": low || void 0,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: medicine.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: medicine.dose })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: medicine.category }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "app-stock-cell",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: justApplied ? "app-stock-num is-changed" : "app-stock-num",
											children: value
										}, value),
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "units" }),
										justApplied && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("em", {
											className: "app-delta",
											children: ["−", sold]
										}, `d${settled}`)
									]
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: low ? "app-state is-low" : "app-state",
									children: low ? "Low stock" : "In stock"
								}) })
							]
						}, medicine.name);
					}) })]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "app-ledger-note",
				"data-lit": motion && finished || void 0,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 15 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Stock levels update with each recorded sale." })]
			})
		]
	});
}
var hisRest = {
	hold: 0,
	settled: true,
	target: null,
	selected: null,
	press: 0
};
var hisFrames = [
	{
		hold: 1200,
		settled: false,
		target: null,
		selected: null,
		press: 0
	},
	{
		hold: 1400,
		settled: true,
		target: null,
		selected: null,
		press: 0
	},
	{
		hold: 900,
		settled: true,
		target: "row-2",
		selected: null,
		press: 0
	},
	{
		hold: 3400,
		settled: true,
		target: "row-2",
		selected: 2,
		press: 1
	}
];
var transactions = [
	[
		"#0048",
		"10:42 AM",
		"Sale",
		"₱ 18.00"
	],
	[
		"#0047",
		"10:31 AM",
		"Sale",
		"₱ 87.50"
	],
	[
		"#0046",
		"10:18 AM",
		"Refund",
		"−₱ 16.00"
	],
	[
		"#0045",
		"09:56 AM",
		"Sale",
		"₱ 35.00"
	],
	[
		"#0044",
		"09:35 AM",
		"Sale",
		"₱ 62.00"
	]
];
function TransactionHistory({ frame, register, motion }) {
	const pending = motion && !frame.settled;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "app-ledger",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "app-ledger-title",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sales & returns" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", { children: "Transaction history" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "app-outline-action",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcwClock, { size: 14 }), " Records"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "app-ledger-tools",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "app-filter",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { size: 14 }), " All transactions"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sample transactions" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "app-table-wrap",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "app-table app-history-table",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Transaction" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Time" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Type" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Amount" })
					] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: transactions.map(([id, time, type, amount], index) => {
						const isNew = index === 0;
						const waiting = isNew && pending;
						const label = waiting ? "Saving" : type;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							ref: register(`row-${index}`),
							"data-pending": waiting || void 0,
							"data-new": isNew && motion && frame.settled && frame.target === null || void 0,
							"data-selected": motion && frame.selected === index || void 0,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "app-transaction-id",
									children: [type === "Refund" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDownLeft, { size: 15 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 15 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: id })]
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: time }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: type === "Refund" ? "app-state is-refund" : waiting ? "app-state is-pending" : "app-state",
									children: label
								}, label) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: amount })
							]
						}, id);
					}) })]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "app-ledger-note",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { size: 16 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sales, returns and refunds in one transaction record." })]
			})
		]
	});
}
/** An illustration built with HTML. It replays a short, scripted sale; the labels never perform real transactions. */
function PharmacyPreview({ chapter, active = false, still = false, hold = false }) {
	const title = projectChapters.find((item) => item.id === chapter).title;
	const innerRef = (0, import_react.useRef)(null);
	const motion = active && !still;
	const paused = hold;
	const pos = useDemo(posFrames, posRest, motion && chapter === "pos", paused);
	const inv = useDemo(invFrames, invRest, motion && chapter === "inventory", paused);
	const his = useDemo(hisFrames, hisRest, motion && chapter === "history", paused);
	const run = chapter === "pos" ? pos : chapter === "inventory" ? inv : his;
	const target = chapter === "pos" ? pos.frame.target : chapter === "history" ? his.frame.target : null;
	const pressing = chapter === "pos" ? pos.frame.press : his.frame.press;
	const { register, cursor } = useCursor(innerRef, motion ? target : null, run.index + run.cycle * 100);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "work-app-preview",
		role: "img",
		"aria-label": `Illustrative Pharxmaco ${title.toLowerCase()} interface using sample data, not an actual application screenshot.`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "app-preview-inner",
			"aria-hidden": "true",
			ref: innerRef,
			"data-live": motion || void 0,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "app-sidebar",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "app-brand",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
								size: 29,
								strokeWidth: 4
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Pharxmaco" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Point of sale & inventory" })] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "app-sidebar-nav",
							children: [navigation.map(({ id, label, Icon }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: chapter === id ? "is-selected" : void 0,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
									size: 17,
									strokeWidth: 1.6
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label })]
							}, id)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, {
								size: 17,
								strokeWidth: 1.6
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Products" })] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "app-staff",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "C" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Cashier" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Staff workspace" })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 13 })
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "app-workspace",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "app-toolbar",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "app-search",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 15 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: chapter === "history" ? "Search transactions" : "Search medicine, brand or barcode" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "app-sample-label",
							children: "Sample data"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "app-screen",
						children: chapter === "pos" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PointOfSale, {
							frame: pos.frame,
							register,
							motion
						}) : chapter === "inventory" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Inventory, {
							frame: inv.frame,
							motion
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TransactionHistory, {
							frame: his.frame,
							register,
							motion
						})
					}, run.cycle)]
				}),
				chapter !== "inventory" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cursor, {
					cursor: motion ? cursor : {
						...cursor,
						visible: false
					},
					pressing: motion ? pressing : 0
				})
			]
		})
	});
}
//#endregion
//#region components/ui/pharmacy-project.tsx
function useMediaQuery(query) {
	return (0, import_react.useSyncExternalStore)((0, import_react.useCallback)((onChange) => {
		const media = window.matchMedia(query);
		media.addEventListener("change", onChange);
		return () => media.removeEventListener("change", onChange);
	}, [query]), () => window.matchMedia(query).matches, () => false);
}
function PharmacyProject({ paused = false }) {
	const [active, setActive] = (0, import_react.useState)(0);
	const [fits, setFits] = (0, import_react.useState)(true);
	const [inView, setInView] = (0, import_react.useState)(false);
	const tourRef = (0, import_react.useRef)(null);
	const stageRef = (0, import_react.useRef)(null);
	const stacked = useMediaQuery("(max-width: 1000px)");
	const tallDesktop = useMediaQuery("(min-width: 1101px) and (min-height: 850px)");
	const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
	const stopMotion = paused || reduced;
	const pinned = tallDesktop && fits && !reduced;
	(0, import_react.useEffect)(() => {
		const section = document.getElementById(`work-preview-${projectChapters[active].id}`);
		if (!section) return;
		const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: .3 });
		observer.observe(section);
		return () => observer.disconnect();
	}, [active]);
	(0, import_react.useEffect)(() => {
		const stage = stageRef.current;
		if (!stage) return;
		const measure = () => setFits(stage.scrollHeight + 136 <= window.innerHeight);
		const observer = new ResizeObserver(measure);
		observer.observe(stage);
		window.addEventListener("resize", measure, { passive: true });
		return () => {
			observer.disconnect();
			window.removeEventListener("resize", measure);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		const tour = tourRef.current;
		const stage = stageRef.current;
		if (!pinned || !tour || !stage) return;
		let frame = null;
		const update = () => {
			frame = null;
			const distance = tour.offsetHeight - stage.offsetHeight;
			const top = Number.parseFloat(getComputedStyle(stage).top) || 0;
			const progress = Math.max(0, Math.min(1, (top - tour.getBoundingClientRect().top) / Math.max(1, distance)));
			tour.style.setProperty("--tour-progress", progress.toFixed(4));
			setActive((previous) => {
				const next = Math.min(2, Math.floor(progress * 3));
				return previous === next ? previous : next;
			});
		};
		const queue = () => {
			if (frame === null) frame = requestAnimationFrame(update);
		};
		window.addEventListener("scroll", queue, { passive: true });
		window.addEventListener("resize", queue, { passive: true });
		queue();
		return () => {
			if (frame !== null) cancelAnimationFrame(frame);
			window.removeEventListener("scroll", queue);
			window.removeEventListener("resize", queue);
		};
	}, [pinned]);
	(0, import_react.useEffect)(() => {
		if (!stacked) return;
		const chapters = document.querySelectorAll(".work-preview-chapter");
		const observer = new IntersectionObserver((entries) => {
			for (const entry of entries) if (entry.isIntersecting) {
				const index = projectChapters.findIndex((chapter) => `work-preview-${chapter.id}` === entry.target.id);
				if (index !== -1) setActive(index);
			}
		}, {
			rootMargin: "-15% 0px -45% 0px",
			threshold: 0
		});
		chapters.forEach((chapter) => observer.observe(chapter));
		return () => observer.disconnect();
	}, [stacked]);
	const selectChapter = (index) => {
		setActive(index);
		if (stacked) document.getElementById(`work-preview-${projectChapters[index].id}`)?.scrollIntoView({
			behavior: stopMotion ? "instant" : "smooth",
			block: "start"
		});
		else if (pinned && tourRef.current && stageRef.current) {
			const tour = tourRef.current;
			const stage = stageRef.current;
			const top = Number.parseFloat(getComputedStyle(stage).top) || 0;
			const distance = tour.offsetHeight - stage.offsetHeight;
			const position = index === 0 ? 0 : (index + .15) / 3;
			window.scrollTo({
				top: window.scrollY + tour.getBoundingClientRect().top - top + distance * position,
				behavior: stopMotion ? "instant" : "smooth"
			});
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "work-project",
		"aria-labelledby": "pharmacy-title",
		"data-paused": stopMotion,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "work-tour",
			ref: tourRef,
			"data-pinned": pinned,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "work-stage",
				ref: stageRef,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						className: "work-chapter-nav",
						"aria-label": "Pharxmaco project walkthrough",
						children: projectChapters.map((chapter, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							style: { "--i": index },
							"aria-pressed": active === index,
							"aria-controls": `work-preview-${chapter.id}`,
							onClick: () => selectChapter(index),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "work-chapter-number",
								"aria-hidden": "true",
								children: ["0", index + 1]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: chapter.title })]
						}, chapter.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "work-showcase-grid",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "work-project-summary",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									id: "pharmacy-title",
									children: pharmacyProject.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "work-project-subtitle",
									children: "Point of sale & inventory"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "work-project-status",
									children: [
										"Team project ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											children: "·"
										}),
										" ",
										pharmacyProject.period,
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											children: "·"
										}),
										" Ongoing"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "work-project-title",
									children: pharmacyProject.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
									className: "work-role",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "My contribution" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: "Front-end & back-end development" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "work-project-actions",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: pharmacyProject.liveHref,
										target: "_blank",
										rel: "noopener noreferrer",
										"aria-describedby": "pharmacy-live-note",
										children: [
											"Explore project ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
												size: 17,
												"aria-hidden": "true"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "sr-only",
												children: " (opens in a new tab)"
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: profile.portfolioHref,
										download: true,
										children: ["Project brief ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDownToLine, {
											size: 17,
											"aria-hidden": "true"
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
									className: "work-technology",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Technology" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: "PHP / CodeIgniter 4 / MySQL" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "work-cashier-login",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											id: "pharmacy-live-note",
											children: "The live system opens to the staff sign-in page."
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Cashier login" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Username" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "cashier" }) })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Password" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "cashier123" }) })] })] })
									]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "work-previews",
							children: projectChapters.map((chapter, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								id: `work-preview-${chapter.id}`,
								className: "work-preview-chapter",
								"data-active": active === index,
								"aria-labelledby": `work-chapter-${chapter.id}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
										className: "work-mobile-chapter",
										id: `work-chapter-${chapter.id}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											"aria-hidden": "true",
											children: ["0", index + 1]
										}), chapter.title]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
										className: "work-preview-figure",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PharmacyPreview, {
											chapter: chapter.id,
											active: active === index,
											still: stopMotion,
											hold: !inView
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Illustrative preview · Sample data" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "work-preview-count",
											"aria-hidden": "true",
											children: [
												"0",
												index + 1,
												" / 03"
											]
										})] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "work-chapter-caption",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: chapter.caption }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: chapter.description })]
									})
								]
							}, chapter.id))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "work-scroll-cue",
						"aria-hidden": "true",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 15 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: active < 2 ? `0${active + 2} ${projectChapters[active + 1].title}` : "End of project walkthrough" }, active)]
					})
				]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "work-project-notes",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { children: "Behind the interface" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "I contributed to POS and sales transactions, inventory and automatic stock updates, authentication and role-based access, and transaction history with return and refund processing. My work also includes database integration, debugging, and interface improvements." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "work-scope-note",
					children: "Sales forecasting is part of the wider project scope."
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { children: "Technologies used" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "work-full-stack",
				children: pharmacyProject.technologies.join(" / ")
			})] })]
		})]
	});
}
//#endregion
//#region app/lib/about-motion.ts
/**
* Timing helpers for the About section's education timeline.
*
* The line, the travelling spark, the dots and the text are all CSS animations. CSS cannot know where each
* dot sits along the line, so this measures them and writes --d (ms) on each node: the moment the spark
* reaches it. It also counts "Year 4 of 4" up from 1 as the spark passes that node.
*
* DRAW_MS and EASE mirror --edu-draw and --edu-ease in about-editorial.css; change them together.
* Everything here is finite and runs once per reveal. No render loop, nothing hidden when it is off.
*/
var DRAW_MS = 1500;
var EASE$1 = [
	.55,
	.05,
	.25,
	1
];
var NODE_RADIUS = 6.5;
var COUNT_STEP_MS = 240;
/** Fraction of the animation's duration at which a cubic-bezier easing reaches `progress`. */
function timeAtProgress([x1, y1, x2, y2], progress) {
	const bezier = (a, b, s) => 3 * (1 - s) * (1 - s) * s * a + 3 * (1 - s) * s * s * b + s * s * s;
	let low = 0;
	let high = 1;
	for (let i = 0; i < 24; i++) {
		const mid = (low + high) / 2;
		if (bezier(y1, y2, mid) < progress) low = mid;
		else high = mid;
	}
	return bezier(x1, x2, (low + high) / 2);
}
function startAboutMotion(root) {
	const education = root.querySelector(".about-education");
	if (!education) return () => {};
	const stacked = window.matchMedia("(max-width: 1000px)");
	const counter = education.querySelector("[data-count-to]");
	const target = Number(counter?.dataset.countTo) || 0;
	const timers = [];
	const measure = () => {
		const box = education.querySelector(stacked.matches ? ".education-facts" : ".education-path")?.getBoundingClientRect();
		if (!box || !box.width) return;
		education.querySelectorAll(".education-study, .education-fact").forEach((node) => {
			const rect = node.getBoundingClientRect();
			const progress = Math.min(1, Math.max(0, (rect.left - box.left + NODE_RADIUS) / box.width));
			node.style.setProperty("--d", `${Math.round(timeAtProgress(EASE$1, progress) * DRAW_MS)}ms`);
		});
	};
	measure();
	const resize = new ResizeObserver(measure);
	resize.observe(education);
	const countUp = () => {
		if (!counter || target < 2) return;
		const node = counter.closest(".education-fact");
		const arrival = parseFloat(node?.style.getPropertyValue("--d") || "0") || 0;
		counter.textContent = "1";
		for (let value = 2; value <= target; value++) timers.push(window.setTimeout(() => {
			counter.textContent = String(value);
		}, 150 + arrival + (value - 1) * COUNT_STEP_MS));
	};
	let watcher = null;
	if (education.dataset.revealed !== "true") {
		watcher = new MutationObserver(() => {
			if (education.dataset.revealed !== "true") return;
			watcher?.disconnect();
			watcher = null;
			countUp();
		});
		watcher.observe(education, {
			attributes: true,
			attributeFilter: ["data-revealed"]
		});
	}
	return () => {
		resize.disconnect();
		watcher?.disconnect();
		timers.forEach(window.clearTimeout);
		if (counter) counter.textContent = String(target);
		education.querySelectorAll(".education-study, .education-fact").forEach((node) => node.style.removeProperty("--d"));
	};
}
//#endregion
//#region components/ui/toolkit.tsx
/**
* Toolkit, grouped by what each tool does. Logos are single-path marks from simple-icons (CC0),
* drawn with currentColor so they follow the theme. Static on purpose: nothing loops, nothing is hidden.
*/
var logos = {
	php: "M7.01 10.207h-.944l-.515 2.648h.838c.556 0 .97-.105 1.242-.314.272-.21.455-.559.55-1.049.092-.47.05-.802-.124-.995-.175-.193-.523-.29-1.047-.29zM12 5.688C5.373 5.688 0 8.514 0 12s5.373 6.313 12 6.313S24 15.486 24 12c0-3.486-5.373-6.312-12-6.312zm-3.26 7.451c-.261.25-.575.438-.917.551-.336.108-.765.164-1.285.164H5.357l-.327 1.681H3.652l1.23-6.326h2.65c.797 0 1.378.209 1.744.628.366.418.476 1.002.33 1.752a2.836 2.836 0 0 1-.305.847c-.143.255-.33.49-.561.703zm4.024.715l.543-2.799c.063-.318.039-.536-.068-.651-.107-.116-.336-.174-.687-.174H11.46l-.704 3.625H9.388l1.23-6.327h1.367l-.327 1.682h1.218c.767 0 1.295.134 1.586.401s.378.7.263 1.299l-.572 2.944h-1.389zm7.597-2.265a2.782 2.782 0 0 1-.305.847c-.143.255-.33.49-.561.703a2.44 2.44 0 0 1-.917.551c-.336.108-.765.164-1.286.164h-1.18l-.327 1.682h-1.378l1.23-6.326h2.649c.797 0 1.378.209 1.744.628.366.417.477 1.001.331 1.751zM17.766 10.207h-.943l-.516 2.648h.838c.557 0 .971-.105 1.242-.314.272-.21.455-.559.551-1.049.092-.47.049-.802-.125-.995s-.524-.29-1.047-.29z",
	codeigniter: "M11.466 0c.88 1.423-.28 3.306-1.207 4.358-.899 1.02-1.992 1.873-2.985 2.8-1.066.996-2.091 2.044-2.967 3.213-1.753 2.339-2.827 5.28-2.038 8.199.788 2.916 3.314 4.772 6.167 5.429-1.44-.622-2.786-2.203-2.79-3.82-.003-1.765 1.115-3.262 2.505-4.246-.167.632-.258 1.21.155 1.774a1.68 1.68 0 0 0 1.696.642c1.487-.326 1.556-1.96.674-2.914-.872-.943-1.715-2.009-1.384-3.377.167-.685.588-1.328 1.121-1.787-.41 1.078.755 2.14 1.523 2.67 1.332.918 2.793 1.612 4.017 2.688 1.288 1.132 2.24 2.661 2.047 4.435-.208 1.923-1.736 3.26-3.45 3.936 3.622-.8 7.365-3.61 7.44-7.627.093-3.032-1.903-5.717-5.158-7.384.19.48.074.697-.058.924-.55.944-2.082 1.152-2.835.184-1.205-1.548.025-3.216.197-4.855.215-2.055-1.073-4.049-2.67-5.242z",
	mysql: "M16.405 5.501c-.115 0-.193.014-.274.033v.013h.014c.054.104.146.18.214.273.054.107.1.214.154.32l.014-.015c.094-.066.14-.172.14-.333-.04-.047-.046-.094-.08-.14-.04-.067-.126-.1-.18-.153zM5.77 18.695h-.927a50.854 50.854 0 00-.27-4.41h-.008l-1.41 4.41H2.45l-1.4-4.41h-.01a72.892 72.892 0 00-.195 4.41H0c.055-1.966.192-3.81.41-5.53h1.15l1.335 4.064h.008l1.347-4.064h1.095c.242 2.015.384 3.86.428 5.53zm4.017-4.08c-.378 2.045-.876 3.533-1.492 4.46-.482.716-1.01 1.073-1.583 1.073-.153 0-.34-.046-.566-.138v-.494c.11.017.24.026.386.026.268 0 .483-.075.647-.222.197-.18.295-.382.295-.605 0-.155-.077-.47-.23-.944L6.23 14.615h.91l.727 2.36c.164.536.233.91.205 1.123.4-1.064.678-2.227.835-3.483zm12.325 4.08h-2.63v-5.53h.885v4.85h1.745zm-3.32.135l-1.016-.5c.09-.076.177-.158.255-.25.433-.506.648-1.258.648-2.253 0-1.83-.718-2.746-2.155-2.746-.704 0-1.254.232-1.65.697-.43.508-.646 1.256-.646 2.245 0 .972.19 1.686.574 2.14.35.41.877.615 1.583.615.264 0 .506-.033.725-.098l1.325.772.36-.622zM15.5 17.588c-.225-.36-.337-.94-.337-1.736 0-1.393.424-2.09 1.27-2.09.443 0 .77.167.977.5.224.362.336.936.336 1.723 0 1.404-.424 2.108-1.27 2.108-.445 0-.77-.167-.978-.5zm-1.658-.425c0 .47-.172.856-.516 1.156-.344.3-.803.45-1.384.45-.543 0-1.064-.172-1.573-.515l.237-.476c.438.22.833.328 1.19.328.332 0 .593-.073.783-.22a.754.754 0 00.3-.615c0-.33-.23-.61-.648-.845-.388-.213-1.163-.657-1.163-.657-.422-.307-.632-.636-.632-1.177 0-.45.157-.81.47-1.085.315-.278.72-.415 1.22-.415.512 0 .98.136 1.4.41l-.213.476a2.726 2.726 0 00-1.064-.23c-.283 0-.502.068-.654.206a.685.685 0 00-.248.524c0 .328.234.61.666.85.393.215 1.187.67 1.187.67.433.305.648.63.648 1.168zm9.382-5.852c-.535-.014-.95.04-1.297.188-.1.04-.26.04-.274.167.055.053.063.14.11.214.08.134.218.313.346.407.14.11.28.216.427.31.26.16.555.255.81.416.145.094.293.213.44.313.073.05.12.14.214.172v-.02c-.046-.06-.06-.147-.105-.214-.067-.067-.134-.127-.2-.193a3.223 3.223 0 00-.695-.675c-.214-.146-.682-.35-.77-.595l-.013-.014c.146-.013.32-.066.46-.106.227-.06.435-.047.67-.106.106-.027.213-.06.32-.094v-.06c-.12-.12-.21-.283-.334-.395a8.867 8.867 0 00-1.104-.823c-.21-.134-.476-.22-.697-.334-.08-.04-.214-.06-.26-.127-.12-.146-.19-.34-.275-.514a17.69 17.69 0 01-.547-1.163c-.12-.262-.193-.523-.34-.763-.69-1.137-1.437-1.826-2.586-2.5-.247-.14-.543-.2-.856-.274-.167-.008-.334-.02-.5-.027-.11-.047-.216-.174-.31-.235-.38-.24-1.364-.76-1.644-.072-.18.434.267.862.422 1.082.115.153.26.328.34.5.047.116.06.235.107.356.106.294.207.622.347.897.073.14.153.287.247.413.054.073.146.107.167.227-.094.136-.1.334-.154.5-.24.757-.146 1.693.194 2.25.107.166.362.534.703.393.3-.12.234-.5.32-.835.02-.08.007-.133.048-.187v.015c.094.188.188.367.274.555.206.328.566.668.867.895.16.12.287.328.487.402v-.02h-.015c-.043-.058-.1-.086-.154-.133a3.445 3.445 0 01-.35-.4 8.76 8.76 0 01-.747-1.218c-.11-.21-.202-.436-.29-.643-.04-.08-.04-.2-.107-.24-.1.146-.247.273-.32.453-.127.288-.14.642-.188 1.01-.027.007-.014 0-.027.014-.214-.052-.287-.274-.367-.46-.2-.475-.233-1.238-.06-1.785.047-.14.247-.582.167-.716-.042-.127-.174-.2-.247-.303a2.478 2.478 0 01-.24-.427c-.16-.374-.24-.788-.414-1.162-.08-.173-.22-.354-.334-.513-.127-.18-.267-.307-.368-.52-.033-.073-.08-.194-.027-.274.014-.054.042-.075.094-.09.088-.072.335.022.422.062.247.1.455.194.662.334.094.066.195.193.315.226h.14c.214.047.455.014.655.073.355.114.675.28.962.46a5.953 5.953 0 012.085 2.286c.08.154.115.295.188.455.14.33.313.663.455.982.14.315.275.636.476.897.1.14.502.213.682.286.133.06.34.115.46.188.23.14.454.3.67.454.11.076.443.243.463.378z",
	html: "M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z",
	css: "M0 0v20.16A3.84 3.84 0 0 0 3.84 24h16.32A3.84 3.84 0 0 0 24 20.16V3.84A3.84 3.84 0 0 0 20.16 0Zm14.256 13.08c1.56 0 2.28 1.08 2.304 2.64h-1.608c.024-.288-.048-.6-.144-.84-.096-.192-.288-.264-.552-.264-.456 0-.696.264-.696.84-.024.576.288.888.768 1.08.72.288 1.608.744 1.92 1.296q.432.648.432 1.656c0 1.608-.912 2.592-2.496 2.592-1.656 0-2.4-1.032-2.424-2.688h1.68c0 .792.264 1.176.792 1.176.264 0 .456-.072.552-.24.192-.312.24-1.176-.048-1.512-.312-.408-.912-.6-1.32-.816q-.828-.396-1.224-.936c-.24-.36-.36-.888-.36-1.536 0-1.44.936-2.472 2.424-2.448m5.4 0c1.584 0 2.304 1.08 2.328 2.64h-1.608c0-.288-.048-.6-.168-.84-.096-.192-.264-.264-.528-.264-.48 0-.72.264-.72.84s.288.888.792 1.08c.696.288 1.608.744 1.92 1.296.264.432.408.984.408 1.656.024 1.608-.888 2.592-2.472 2.592-1.68 0-2.424-1.056-2.448-2.688h1.68c0 .744.264 1.176.792 1.176.264 0 .456-.072.552-.24.216-.312.264-1.176-.048-1.512-.288-.408-.888-.6-1.32-.816-.552-.264-.96-.576-1.2-.936s-.36-.888-.36-1.536c-.024-1.44.912-2.472 2.4-2.448m-11.031.018c.711-.006 1.419.198 1.839.63.432.432.672 1.128.648 1.992H9.336c.024-.456-.096-.792-.432-.96-.312-.144-.768-.048-.888.24-.12.264-.192.576-.168.864v3.504c0 .744.264 1.128.768 1.128a.65.65 0 0 0 .552-.264c.168-.24.192-.552.168-.84h1.776c.096 1.632-.984 2.712-2.568 2.688-1.536 0-2.496-.864-2.472-2.472v-4.032c0-.816.24-1.44.696-1.848.432-.408 1.146-.624 1.857-.63",
	javascript: "M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z",
	jquery: "M1.525 5.87c-2.126 3.054-1.862 7.026-.237 10.269.037.079.078.154.118.229.023.052.049.1.077.15.013.027.031.056.047.082.026.052.054.102.081.152l.157.266c.03.049.057.097.09.146.056.094.12.187.178.281.026.04.05.078.079.117a6.368 6.368 0 00.31.445c.078.107.156.211.24.315.027.038.058.076.086.115l.22.269c.028.03.055.067.084.099.098.118.202.233.306.35l.005.006a3.134 3.134 0 00.425.44c.08.083.16.165.245.245l.101.097c.111.105.223.209.34.309.002 0 .003.002.005.003l.057.05c.102.089.205.178.31.26l.125.105c.085.068.174.133.26.2l.137.105c.093.07.192.139.287.207.035.025.07.05.106.073l.03.023.28.185.12.08c.148.094.294.184.44.272.041.02.084.044.123.068.108.062.22.125.329.183.06.034.122.063.184.094.075.042.153.083.234.125a.324.324 0 01.056.023c.033.015.064.031.096.047.12.06.245.118.375.175.024.01.05.02.076.034.144.063.289.123.438.182.034.01.07.027.105.04.135.051.274.103.411.152l.05.018c.154.052.305.102.46.15.036.01.073.023.111.033.16.048.314.105.474.137 10.273 1.872 13.258-6.177 13.258-6.177-2.508 3.266-6.958 4.127-11.174 3.169-.156-.036-.312-.086-.47-.132a13.539 13.539 0 01-.567-.182l-.062-.024c-.136-.046-.267-.097-.4-.148a1.615 1.615 0 00-.11-.04c-.148-.06-.29-.121-.433-.184-.031-.01-.057-.024-.088-.036a23.44 23.44 0 01-.362-.17 1.485 1.485 0 01-.106-.052c-.094-.044-.188-.095-.28-.143a3.947 3.947 0 01-.187-.096c-.114-.06-.227-.125-.34-.187-.034-.024-.073-.044-.112-.066a15.922 15.922 0 01-.439-.27 2.107 2.107 0 01-.118-.078 6.01 6.01 0 01-.312-.207c-.035-.023-.067-.048-.103-.073a9.553 9.553 0 01-.295-.212c-.042-.034-.087-.066-.132-.1-.088-.07-.177-.135-.265-.208l-.118-.095a10.593 10.593 0 01-.335-.28.258.258 0 00-.037-.031l-.347-.316-.1-.094c-.082-.084-.166-.164-.25-.246l-.098-.1a9.081 9.081 0 01-.309-.323l-.015-.016c-.106-.116-.21-.235-.313-.355-.027-.03-.053-.064-.08-.097l-.227-.277a21.275 21.275 0 01-.34-.449C2.152 11.79 1.306 7.384 3.177 3.771m4.943-.473c-1.54 2.211-1.454 5.169-.254 7.508a9.111 9.111 0 00.678 1.133c.23.33.484.721.793.988.107.122.223.24.344.36l.09.09c.114.11.232.217.35.325l.016.013a9.867 9.867 0 00.414.342c.034.023.063.05.096.073.14.108.282.212.428.316l.015.009c.062.045.128.086.198.13.028.018.06.042.09.06.106.068.21.132.318.197.017.007.032.016.048.023.09.055.188.108.282.157.033.02.065.035.1.054.066.033.132.068.197.102l.032.014c.135.067.273.129.408.19.034.014.063.025.092.039.111.048.224.094.336.137.05.017.097.037.144.052.102.038.21.073.31.108l.14.045c.147.045.295.104.449.13C22.164 17.206 24 11.098 24 11.098c-1.653 2.38-4.852 3.513-8.261 2.628a8.04 8.04 0 01-.449-.13c-.048-.014-.09-.029-.136-.043-.104-.036-.211-.07-.312-.109l-.144-.054c-.113-.045-.227-.087-.336-.135-.034-.015-.065-.025-.091-.04-.14-.063-.281-.125-.418-.192l-.206-.107-.119-.06a5.673 5.673 0 01-.265-.15.62.62 0 01-.062-.035c-.106-.066-.217-.13-.318-.198-.034-.019-.065-.042-.097-.062l-.208-.136c-.144-.1-.285-.208-.428-.313-.032-.029-.063-.053-.094-.079-1.499-1.178-2.681-2.79-3.242-4.613-.59-1.897-.46-4.023.56-5.75m4.292-.147c-.909 1.334-.996 2.99-.37 4.46.665 1.563 2.024 2.79 3.608 3.37.065.025.128.046.196.07l.088.027c.092.03.185.063.28.084 4.381.845 5.567-2.25 5.886-2.704-1.043 1.498-2.792 1.857-4.938 1.335a4.85 4.85 0 01-.516-.16 6.352 6.352 0 01-.618-.254 6.53 6.53 0 01-1.082-.66c-1.922-1.457-3.113-4.236-1.859-6.5"
};
var groups = [
	{
		id: "backend",
		title: "Backend",
		tools: [{
			logo: "php",
			name: "PHP"
		}, {
			logo: "codeigniter",
			name: "CodeIgniter 4"
		}]
	},
	{
		id: "database",
		title: "Database",
		tools: [{
			logo: "mysql",
			name: "MySQL"
		}]
	},
	{
		id: "frontend",
		title: "Frontend",
		tools: [
			{
				logo: "html",
				name: "HTML"
			},
			{
				logo: "css",
				name: "CSS"
			},
			{
				logo: "javascript",
				name: "JavaScript"
			},
			{
				logo: "jquery",
				name: "jQuery/AJAX"
			}
		]
	}
];
function Logo({ name }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		viewBox: "0 0 24 24",
		width: "20",
		height: "20",
		fill: "currentColor",
		"aria-hidden": "true",
		focusable: "false",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: logos[name] })
	});
}
/** Logos stay readable; the shared motion controller pops each chip in once, and the chips catch the pointer's moonlight on hover. */
function Toolkit() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "toolkit",
		"aria-labelledby": "toolkit-title",
		"data-scroll-reveal": true,
		"data-reveal-stagger": true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			className: "toolkit-heading",
			id: "toolkit-title",
			"data-reveal-detail": true,
			children: "My development toolkit"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "toolkit-groups",
			children: groups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "toolkit-group",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "toolkit-group-title",
					id: `toolkit-${group.id}`,
					"data-reveal-detail": true,
					children: group.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "toolkit-list",
					"aria-labelledby": `toolkit-${group.id}`,
					children: group.tools.map((tool) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						"data-reveal-detail": "pop",
						"data-spotlight": true,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, { name: tool.logo }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tool.name })]
					}, tool.name))
				})]
			}, group.id))
		})]
	});
}
//#endregion
//#region components/ui/about-section.tsx
var resumeFormat = profile.resumeHref.split(".").pop()?.toUpperCase() ?? "FILE";
var [degreeName, degreeField] = profile.degree.split(" in ");
/**
* "Web developer." typed one character at a time, with a caret that trails the last letter.
* Screen readers get the plain text; the per-character spans are hidden from them.
* Spaces sit between inline-block words, so the line can still wrap without splitting a word.
*/
function TypedRole({ text }) {
	const words = text.split(" ");
	const total = text.length;
	let index = 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "sr-only",
		children: text
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "role-typed",
		"aria-hidden": "true",
		style: { "--n": total },
		children: words.map((word, w) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "role-word",
			children: [...word].map((char) => {
				const i = index++;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: i === total - 1 ? "role-char is-last" : "role-char",
					style: { "--i": i },
					children: char
				}, i);
			})
		}), w < words.length - 1 ? (index++, " ") : ""] }, w))
	})] });
}
/** A highlighted phrase; the marker sweeps in after the paragraph reveals, one phrase after another. */
function Key({ order, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("mark", {
		style: { "--k": order },
		children
	});
}
function AboutSection({ paused = false }) {
	const sectionRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (paused || !sectionRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		return startAboutMotion(sectionRef.current);
	}, [paused]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		ref: sectionRef,
		id: "about",
		className: "about-section about-editorial wrap section-space",
		"aria-labelledby": "about-title",
		"data-paused": paused,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "about-orbital-lines",
				"aria-hidden": "true",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "about-introduction",
				"data-scroll-reveal": true,
				"data-reveal-stagger": true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					id: "about-title",
					"data-reveal-detail": "lines",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "reveal-line",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "reveal-line-inner",
							children: "Hi, I’m Sean."
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "reveal-line",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "reveal-line-inner about-role",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TypedRole, { text: "Web developer." })
						})
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "about-education",
				"aria-labelledby": "education-title",
				"data-scroll-reveal": true,
				"data-reveal-stagger": true,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					id: "education-title",
					className: "about-section-label",
					"data-reveal-detail": true,
					children: "Education"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "education-path",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "education-study",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", { children: [
							degreeName,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"in ",
							degreeField
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: profile.school })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "education-facts",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "education-fact",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Academic period" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: profile.educationPeriod })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "education-fact is-current",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Current year" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", { children: [
									"Year ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"data-count-to": profile.yearOfStudy,
										children: profile.yearOfStudy
									}),
									" of ",
									profile.programYears
								] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "education-fact",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Section" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: profile.section })]
							})
						]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "about-biography",
				"data-scroll-reveal": true,
				"data-reveal-stagger": true,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "about-bio-text",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						"data-reveal-detail": true,
						children: [
							"I’m ",
							profile.fullName,
							", a fourth-year ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Key, {
								order: 0,
								children: "Information Systems"
							}),
							" student based in ",
							profile.location,
							"."
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						"data-reveal-detail": true,
						children: [
							"I work on front-end and back-end features for our ongoing",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", { className: "about-desktop-break" }),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Key, {
								order: 1,
								children: "Pharxmaco Drugstore"
							}),
							" team project, using ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Key, {
								order: 2,
								children: "PHP"
							}),
							", ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Key, {
								order: 3,
								children: "CodeIgniter 4"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", { className: "about-desktop-break" }),
							" and ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Key, {
								order: 4,
								children: "MySQL"
							}),
							"."
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "about-bio-actions",
					"data-reveal-detail": true,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						className: "resume-cta about-resume",
						href: profile.resumeHref,
						download: true,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Download résumé" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "resume-format",
								children: resumeFormat
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDownToLine, {
								size: 21,
								"aria-hidden": "true"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "availability-pill",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { "aria-hidden": "true" }), profile.availability]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toolkit, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "about-details",
				"data-scroll-reveal": true,
				"data-reveal-stagger": true,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-reveal-detail": true,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "On our team project" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "For our Pharxmaco Drugstore project, I work on both the front end and back end using PHP, CodeIgniter 4, MySQL, and browser technologies. I contribute to sales and inventory features, user access, database integration, debugging, and interface improvements. My technical work includes SQL queries and CRUD operations." })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-reveal-detail": true,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "How I work" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Debugging helps me work through technical problems. Working with stock updates, transaction history, and refunds has also taught me to pay close attention to details. I collaborate with my project team and am willing to learn new technologies and improve my skills." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "about-study-focus",
							"aria-label": "Study focus",
							children: profile.studyFocus.map((topic) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: topic }, topic))
						})
					]
				})]
			})
		]
	});
}
//#endregion
//#region components/ui/starfield.tsx
var TONES = [
	"#e4eaff",
	"#bec8ff",
	"#9fb0ff"
];
var POOL = 130;
function createStars() {
	return Array.from({ length: POOL }, () => {
		const depth = Math.random();
		return {
			x: Math.random(),
			y: Math.random(),
			r: .5 + depth * 1.1,
			depth,
			phase: Math.random() * Math.PI * 2,
			tone: TONES[Math.floor(Math.random() * TONES.length)]
		};
	});
}
/**
* Quiet starfield behind the page content, so the night sky continues after the hero.
* Deeper stars drift more as you scroll. Static when motion is paused or reduced.
*/
function Starfield({ paused = false }) {
	const layerRef = (0, import_react.useRef)(null);
	const canvasRef = (0, import_react.useRef)(null);
	const stars = (0, import_react.useRef)([]);
	(0, import_react.useEffect)(() => {
		const layer = layerRef.current;
		const canvas = canvasRef.current;
		const context = canvas?.getContext("2d");
		if (!layer || !canvas || !context) return;
		const ctx = context;
		if (!stars.current.length) stars.current = createStars();
		const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
		const animate = !paused && !reduced.matches;
		let width = 0, height = 0, count = POOL, time = 0, visible = true;
		const draw = () => {
			ctx.clearRect(0, 0, width, height);
			const scroll = animate ? window.scrollY : 0;
			for (let i = 0; i < count; i++) {
				const star = stars.current[i];
				const y = ((star.y * height - scroll * (.02 + star.depth * .07)) % height + height) % height;
				const x = star.x * width + (animate ? Math.sin(time * .05 + star.phase) * 3 * star.depth : 0);
				const twinkle = animate ? .55 + .45 * Math.sin(time * (.6 + star.depth) + star.phase) : .8;
				ctx.globalAlpha = (.18 + .5 * star.depth) * twinkle;
				ctx.fillStyle = star.tone;
				ctx.beginPath();
				ctx.arc(x, y, star.r, 0, Math.PI * 2);
				ctx.fill();
			}
			ctx.globalAlpha = 1;
		};
		const resize = () => {
			const nextWidth = canvas.clientWidth, nextHeight = canvas.clientHeight;
			if (nextWidth === width && Math.abs(nextHeight - height) < 120) return;
			const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
			width = nextWidth;
			height = nextHeight;
			canvas.width = Math.round(width * ratio);
			canvas.height = Math.round(height * ratio);
			ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
			count = width < 700 ? 55 : width < 1200 ? 90 : POOL;
			draw();
		};
		const loop = createFrameLoop((delta) => {
			time += delta / 1e3;
			draw();
		});
		const sync = () => loop.setRunning(animate && visible && !document.hidden);
		const observer = new IntersectionObserver(([entry]) => {
			visible = entry.isIntersecting;
			sync();
			if (visible) draw();
		});
		observer.observe(layer);
		window.addEventListener("resize", resize, { passive: true });
		document.addEventListener("visibilitychange", sync);
		resize();
		sync();
		return () => {
			loop.dispose();
			observer.disconnect();
			window.removeEventListener("resize", resize);
			document.removeEventListener("visibilitychange", sync);
		};
	}, [paused]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref: layerRef,
		className: "starfield-layer",
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", { ref: canvasRef })
	});
}
//#endregion
//#region app/lib/scroll-spy.ts
/** Marks the nav link of the section currently being read with aria-current="location". */
function startScrollSpy(nav) {
	const entries = Array.from(nav.querySelectorAll("a[href^=\"#\"]")).map((link) => ({
		link,
		section: document.getElementById(link.hash.slice(1))
	})).filter((entry) => entry.section !== null);
	if (!entries.length) return () => {};
	let frame = null;
	const update = () => {
		frame = null;
		const line = window.innerHeight * .4;
		const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
		let current = null;
		for (const entry of entries) if (entry.section.getBoundingClientRect().top <= line) current = entry.link;
		if (atBottom) current = entries[entries.length - 1].link;
		for (const { link } of entries) if (link === current) link.setAttribute("aria-current", "location");
		else link.removeAttribute("aria-current");
	};
	const queue = () => {
		if (frame === null) frame = requestAnimationFrame(update);
	};
	window.addEventListener("scroll", queue, { passive: true });
	window.addEventListener("resize", queue, { passive: true });
	update();
	return () => {
		window.removeEventListener("scroll", queue);
		window.removeEventListener("resize", queue);
		if (frame !== null) cancelAnimationFrame(frame);
		for (const { link } of entries) link.removeAttribute("aria-current");
	};
}
//#endregion
//#region app/lib/spotlight.ts
/**
* Moonlight that follows the pointer across surfaces marked with [data-spotlight].
* Writes --mx/--my (pointer position inside the surface) for the inner glow and the glowing border.
* Surfaces that also carry [data-tilt] get --rx/--ry, a lean of at most MAX_TILT degrees toward the pointer.
* One delegated listener, one write per frame, fine pointers only (never on touch).
*/
var MAX_TILT = 3.5;
function startSpotlight(root) {
	if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return () => {};
	let frame = null;
	let target = null;
	let x = 0;
	let y = 0;
	const paint = () => {
		frame = null;
		if (!target) return;
		const rect = target.getBoundingClientRect();
		target.style.setProperty("--mx", `${(x - rect.left).toFixed(1)}px`);
		target.style.setProperty("--my", `${(y - rect.top).toFixed(1)}px`);
		if (target.hasAttribute("data-tilt") && rect.width > 0 && rect.height > 0) {
			const nx = Math.min(.5, Math.max(-.5, (x - rect.left) / rect.width - .5));
			const ny = Math.min(.5, Math.max(-.5, (y - rect.top) / rect.height - .5));
			target.style.setProperty("--ry", `${(nx * 2 * MAX_TILT).toFixed(2)}deg`);
			target.style.setProperty("--rx", `${(-ny * 2 * MAX_TILT).toFixed(2)}deg`);
		}
	};
	const onMove = (event) => {
		if (!(event.target instanceof Element)) return;
		const surface = event.target.closest("[data-spotlight]");
		if (!surface) return;
		target = surface;
		x = event.clientX;
		y = event.clientY;
		if (frame === null) frame = requestAnimationFrame(paint);
	};
	const onOut = (event) => {
		if (!(event.target instanceof Element)) return;
		const surface = event.target.closest("[data-spotlight]");
		if (!surface || event.relatedTarget instanceof Node && surface.contains(event.relatedTarget)) return;
		surface.style.removeProperty("--rx");
		surface.style.removeProperty("--ry");
		if (target === surface && frame !== null) {
			cancelAnimationFrame(frame);
			frame = null;
		}
	};
	root.addEventListener("pointermove", onMove, { passive: true });
	root.addEventListener("pointerout", onOut, { passive: true });
	return () => {
		root.removeEventListener("pointermove", onMove);
		root.removeEventListener("pointerout", onOut);
		if (frame !== null) cancelAnimationFrame(frame);
		root.querySelectorAll("[data-tilt]").forEach((surface) => {
			surface.style.removeProperty("--rx");
			surface.style.removeProperty("--ry");
		});
	};
}
//#endregion
//#region app/lib/parallax.ts
/** Scroll-driven transforms; geometry is measured only when layout changes. */
function startParallax(container) {
	const layers = Array.from(container.querySelectorAll("[data-parallax]")).map((element) => ({
		element,
		anchor: element.parentElement,
		speed: Number(element.dataset.parallax),
		hero: element.dataset.parallaxOrigin === "top",
		top: 0,
		height: 0
	}));
	let frame = null;
	let viewport = window.innerHeight;
	const touch = window.matchMedia("(pointer: coarse)");
	const update = () => {
		frame = null;
		const scroll = window.scrollY;
		for (const layer of layers) {
			if (layer.top + layer.height < scroll || layer.top > scroll + viewport) {
				layer.element.style.willChange = "";
				continue;
			}
			const distance = layer.hero ? Math.max(0, scroll - layer.top) : scroll + viewport / 2 - layer.top - layer.height / 2;
			const limit = layer.hero ? 100 : 30;
			const offset = Math.max(-limit, Math.min(limit, distance * layer.speed * (touch.matches ? .5 : 1)));
			layer.element.style.willChange = "translate";
			layer.element.style.translate = `0 ${offset.toFixed(2)}px`;
		}
	};
	const queue = () => {
		if (frame === null && !document.hidden) frame = requestAnimationFrame(update);
	};
	const measure = () => {
		viewport = window.innerHeight;
		const scroll = window.scrollY;
		for (const layer of layers) {
			const rect = layer.anchor.getBoundingClientRect();
			layer.top = rect.top + scroll;
			layer.height = rect.height;
		}
		queue();
	};
	const onVisibility = () => {
		if (document.hidden && frame !== null) {
			cancelAnimationFrame(frame);
			frame = null;
		} else queue();
	};
	const observer = new ResizeObserver(measure);
	observer.observe(container);
	layers.forEach((layer) => observer.observe(layer.anchor));
	window.addEventListener("scroll", queue, { passive: true });
	window.addEventListener("resize", measure, { passive: true });
	document.addEventListener("visibilitychange", onVisibility);
	measure();
	return () => {
		if (frame !== null) cancelAnimationFrame(frame);
		observer.disconnect();
		window.removeEventListener("scroll", queue);
		window.removeEventListener("resize", measure);
		document.removeEventListener("visibilitychange", onVisibility);
		layers.forEach(({ element }) => {
			element.style.translate = "";
			element.style.willChange = "";
		});
	};
}
//#endregion
//#region app/use-parallax.ts
function useParallax(root, paused, layoutKey) {
	(0, import_react.useEffect)(() => {
		const container = root.current;
		if (!container || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		return startParallax(container);
	}, [
		root,
		paused,
		layoutKey
	]);
}
//#endregion
//#region app/lib/scroll-motion.ts
var EASE = "cubic-bezier(.2,.7,.2,1)";
/**
* Finite compositor animations: no render loop, hidden content, or scroll hijacking.
*
* Markup hooks (all optional):
*   data-scroll-reveal            the block that triggers a reveal when it scrolls into view
*   data-reveal-delay="100"       ms before the reveal starts
*   data-reveal-stagger           only the details animate; the block itself stays put (no double fade)
*   data-reveal-detail            fades and rises, 70ms after the previous detail
*   data-reveal-detail="lines"    heading whose .reveal-line-inner children slide up out of a mask
*   data-reveal-detail="pop"      small scale-and-rise pop, 40ms after the previous pop (chips, tags)
*/
function startScrollReveals(root) {
	const running = /* @__PURE__ */ new Set();
	const finish = (animation) => {
		running.delete(animation);
		animation.cancel();
	};
	const track = (element, keyframes, options) => {
		if (element.contains(document.activeElement)) return;
		const animation = element.animate(keyframes, {
			fill: "backwards",
			...options
		});
		running.add(animation);
		animation.onfinish = () => finish(animation);
	};
	const play = (element, delay, card = false) => track(element, [{
		opacity: .08,
		transform: `translateY(${card ? 38 : 24}px)${card ? " scale(.98)" : ""}`
	}, {
		opacity: 1,
		transform: "translateY(0) scale(1)"
	}], {
		duration: card ? 760 : 620,
		delay,
		easing: EASE
	});
	const playPop = (element, delay) => track(element, [{
		opacity: 0,
		transform: "translateY(10px) scale(.82)"
	}, {
		opacity: 1,
		transform: "translateY(0) scale(1)"
	}], {
		duration: 520,
		delay,
		easing: "cubic-bezier(.3,1.35,.5,1)"
	});
	const playLines = (heading, delay) => {
		heading.querySelectorAll(".reveal-line-inner").forEach((line, index) => track(line, [{ transform: "translateY(110%)" }, { transform: "translateY(0)" }], {
			duration: 780,
			delay: delay + index * 90,
			easing: EASE
		}));
	};
	const observer = new IntersectionObserver((entries) => {
		for (const entry of entries) {
			if (!entry.isIntersecting) continue;
			const element = entry.target;
			observer.unobserve(element);
			element.dataset.revealed = "true";
			if (document.hidden) continue;
			const delay = Number(element.dataset.revealDelay || 0);
			const stagger = element.hasAttribute("data-reveal-stagger");
			if (!stagger) play(element, delay, element.classList.contains("project-card"));
			let step = 0;
			let pop = 0;
			element.querySelectorAll("[data-reveal-detail]").forEach((detail) => {
				const kind = detail.dataset.revealDetail;
				if (kind === "pop") {
					playPop(detail, delay + 120 + pop++ * 40);
					return;
				}
				const start = delay + (stagger ? 0 : 100) + step++ * 70;
				if (kind === "lines") playLines(detail, start);
				else play(detail, start);
			});
		}
	}, {
		threshold: .08,
		rootMargin: "0px 0px -32px 0px"
	});
	root.querySelectorAll("[data-scroll-reveal]:not([data-revealed])").forEach((element) => observer.observe(element));
	const cancelAnimations = () => {
		running.forEach((animation) => animation.cancel());
		running.clear();
	};
	const onVisibility = () => {
		if (document.hidden) cancelAnimations();
	};
	root.addEventListener("focusin", cancelAnimations);
	document.addEventListener("visibilitychange", onVisibility);
	return () => {
		observer.disconnect();
		root.removeEventListener("focusin", cancelAnimations);
		document.removeEventListener("visibilitychange", onVisibility);
		cancelAnimations();
	};
}
function startScrollHeader(header, keepVisible) {
	let frame = null;
	let previous = Math.max(0, window.scrollY);
	let travel = 0;
	let direction = 0;
	let pageHeight = document.documentElement.scrollHeight;
	let viewport = window.innerHeight;
	const progress = header.querySelector(".topbar-progress");
	const update = () => {
		frame = null;
		const scroll = Math.max(0, Math.min(window.scrollY, Math.max(0, pageHeight - viewport)));
		const delta = scroll - previous;
		const nextDirection = Math.sign(delta);
		if (nextDirection !== direction && nextDirection !== 0) {
			travel = 0;
			direction = nextDirection;
		}
		travel += delta;
		header.dataset.scrolled = String(scroll > 24);
		if (keepVisible || scroll < 160) header.dataset.hidden = "false";
		else if (Math.abs(travel) > 12) header.dataset.hidden = String(travel > 0);
		progress?.style.setProperty("transform", `scaleX(${Math.min(1, scroll / Math.max(1, pageHeight - viewport))})`);
		previous = scroll;
	};
	const queue = () => {
		if (frame === null && !document.hidden) frame = requestAnimationFrame(update);
	};
	const measure = () => {
		pageHeight = document.documentElement.scrollHeight;
		viewport = window.innerHeight;
		queue();
	};
	const onVisibility = () => {
		if (document.hidden && frame !== null) {
			cancelAnimationFrame(frame);
			frame = null;
		} else {
			previous = Math.max(0, window.scrollY);
			travel = 0;
			queue();
		}
	};
	header.dataset.hidden = "false";
	const resize = new ResizeObserver(measure);
	resize.observe(document.documentElement);
	window.addEventListener("scroll", queue, { passive: true });
	window.addEventListener("resize", measure, { passive: true });
	document.addEventListener("visibilitychange", onVisibility);
	queue();
	return () => {
		if (frame !== null) cancelAnimationFrame(frame);
		resize.disconnect();
		window.removeEventListener("scroll", queue);
		window.removeEventListener("resize", measure);
		document.removeEventListener("visibilitychange", onVisibility);
		header.dataset.hidden = "false";
	};
}
//#endregion
//#region app/use-scroll-motion.ts
function useScrollMotion(root, header, paused, menuOpen, layoutKey) {
	(0, import_react.useEffect)(() => {
		if (!root.current || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		return startScrollReveals(root.current);
	}, [
		root,
		paused,
		layoutKey
	]);
	(0, import_react.useEffect)(() => {
		if (!header.current) return;
		return startScrollHeader(header.current, paused || menuOpen || window.matchMedia("(prefers-reduced-motion: reduce)").matches);
	}, [
		header,
		paused,
		menuOpen
	]);
}
//#endregion
//#region app/page.tsx
function Asterisk({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		className,
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2.2",
		strokeLinecap: "round",
		"aria-hidden": "true",
		focusable: "false",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" })
	});
}
function Home() {
	const [menuOpen, setMenuOpen] = (0, import_react.useState)(false);
	const [paused, setPaused] = (0, import_react.useState)(false);
	const [reducedMotion, setReducedMotion] = (0, import_react.useState)(false);
	const mainRef = (0, import_react.useRef)(null);
	const headerRef = (0, import_react.useRef)(null);
	const navRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const media = window.matchMedia("(prefers-reduced-motion: reduce)");
		const update = () => setReducedMotion(media.matches);
		update();
		media.addEventListener("change", update);
		return () => media.removeEventListener("change", update);
	}, []);
	(0, import_react.useEffect)(() => {
		if (!menuOpen || !headerRef.current) return;
		const mobile = window.matchMedia("(max-width: 600px)");
		const onResize = () => {
			if (!mobile.matches) setMenuOpen(false);
		};
		const cleanup = dismissWhenOutside(headerRef.current, () => setMenuOpen(false));
		mobile.addEventListener("change", onResize);
		return () => {
			cleanup();
			mobile.removeEventListener("change", onResize);
		};
	}, [menuOpen]);
	const stopMotion = paused || reducedMotion;
	(0, import_react.useEffect)(() => navRef.current ? startScrollSpy(navRef.current) : void 0, []);
	(0, import_react.useEffect)(() => !stopMotion && mainRef.current ? startSpotlight(mainRef.current) : void 0, [stopMotion]);
	useParallax(mainRef, stopMotion, "profile");
	useScrollMotion(mainRef, headerRef, stopMotion, menuOpen, "profile");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		ref: mainRef,
		id: "top",
		tabIndex: -1,
		"data-ui-motion": stopMotion ? "paused" : "playing",
		"data-motion": stopMotion ? "paused" : "playing",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				className: "skip-link",
				href: "#work",
				children: "Skip to work"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				ref: headerRef,
				className: "site-header wrap",
				"data-menu-open": menuOpen,
				onKeyDown: (event) => {
					if (event.key === "Escape" && menuOpen) {
						setMenuOpen(false);
						headerRef.current?.querySelector(".menu-toggle")?.focus();
					}
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "#top",
						className: "wordmark",
						"aria-label": "Sean Villanueva, home",
						children: ["sean", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "wordmark-star",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Asterisk, {})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						ref: navRef,
						className: menuOpen ? "navigation is-open" : "navigation",
						"aria-label": "Main navigation",
						id: "main-navigation",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#work",
								onClick: () => setMenuOpen(false),
								children: "Work"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#about",
								onClick: () => setMenuOpen(false),
								children: "About"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#contact",
								onClick: () => setMenuOpen(false),
								children: "Contact"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: profile.resumeHref,
								download: true,
								onClick: () => setMenuOpen(false),
								children: "Résumé"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: getGmailComposeHref(profile.email),
						target: "_blank",
						rel: "noopener noreferrer",
						title: "Compose an email in Gmail",
						className: "header-contact",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {
								className: "header-contact-dot",
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "header-contact-label",
								children: "Email me"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "sr-only",
								children: " via Gmail (opens in a new tab)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "header-contact-mark",
								"aria-hidden": "true",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Asterisk, {})
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "menu-toggle",
						"aria-label": menuOpen ? "Close navigation" : "Open navigation",
						"aria-expanded": menuOpen,
						"aria-controls": "main-navigation",
						onClick: () => setMenuOpen(!menuOpen),
						children: menuOpen ? "Close −" : "Menu +"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "topbar-progress",
						"aria-hidden": "true"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Component, {
				paused: stopMotion,
				onPausedChange: setPaused
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "portfolio-content",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Starfield, { paused: stopMotion }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "intro-strip wrap",
						"data-scroll-reveal": true,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["PHP, CodeIgniter 4 & MySQL. ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Front-end and back-end web development." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Asterisk, { className: "intro-mark" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						id: "work",
						className: "work-section wrap section-space",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "section-heading work-heading",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								"data-scroll-reveal": true,
								children: ["Selected ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "serif-word",
									children: "work"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								"data-scroll-reveal": true,
								"data-reveal-delay": "90",
								children: "My front-end and back-end contributions to our ongoing pharmacy system."
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PharmacyProject, { paused: stopMotion })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AboutSection, { paused: stopMotion }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CinematicFooter, {
						email: profile.email,
						phone: profile.phone,
						phoneHref: profile.phoneHref,
						location: profile.location,
						resumeHref: profile.resumeHref,
						description: `Based in ${profile.location}. Open to junior web development opportunities.`,
						paused,
						onPausedChange: setPaused
					})
				]
			})
		]
	});
}
//#endregion
export { Home as default };
